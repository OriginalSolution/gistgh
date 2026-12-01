import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

import Parser from "rss-parser";

import { classify } from "./classify";
import { SITE } from "./config";
import { dedupeStories, storyId } from "./dedupe";
import { FEEDS, feedLabel, type FeedDef } from "./feeds";
import type { NewsBundle, Story } from "./types";

const CACHE_PATH = path.join(process.cwd(), ".cache", "news.json");
const USER_AGENT = "BreakingNewsGhana/1.0 (headline aggregator; excerpts and links only)";

type RssItem = {
  title?: string;
  link?: string;
  isoDate?: string;
  pubDate?: string;
  content?: string;
  contentSnippet?: string;
  summary?: string;
  categories?: string[];
  enclosure?: { url?: string; type?: string };
  mediaContent?: unknown;
  mediaThumb?: unknown;
};

const parser = new Parser<Record<string, never>, RssItem>({
  customFields: {
    item: [
      ["media:content", "mediaContent", { keepArray: true }],
      ["media:thumbnail", "mediaThumb", { keepArray: true }],
    ],
  },
});

let memory: { at: number; bundle: NewsBundle } | null = null;
let inflight: Promise<NewsBundle> | null = null;

function sanitizeXml(xml: string) {
  return xml
    .replace(/^\uFEFF/, "")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "")
    .replace(/<\?xml-stylesheet[\s\S]*?\?>/g, "")
    .replace(/(xmlns:media="[^"]*")(?:\s+xmlns:media="[^"]*")+/g, "$1")
    .replace(/&(?!(?:amp|lt|gt|quot|apos|#\d+|#x[0-9a-fA-F]+);)/g, "&amp;");
}

function decodeEntities(value: string) {
  return value
    .replace(/&#(\d+);/g, (_, code: string) => String.fromCodePoint(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, code: string) => String.fromCodePoint(parseInt(code, 16)))
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'");
}

function stripHtml(value: string) {
  return value.replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<style[\s\S]*?<\/style>/gi, " ").replace(/<[^>]+>/g, " ");
}

function cleanText(value: string) {
  return decodeEntities(stripHtml(value)).replace(/\s+/g, " ").trim();
}

function excerptFrom(item: RssItem) {
  const snippet = item.contentSnippet?.trim() ?? "";
  const html = item.summary || item.content || "";
  let text = snippet && snippet.length < 500 ? cleanText(snippet) : cleanText(html);
  text = text.replace(/\s*The post .+ appeared first on .+$/i, "").replace(/\s*read more\.?$/i, "").trim();
  if (text.length > 240) text = `${text.slice(0, 237).replace(/\s+\S*$/, "")}…`;
  return text;
}

function attrUrl(node: unknown): string | null {
  if (!node) return null;
  if (typeof node === "string") return node;
  if (Array.isArray(node)) {
    for (const entry of node) {
      const url = attrUrl(entry);
      if (url) return url;
    }
    return null;
  }
  if (typeof node === "object") {
    const record = node as { url?: string; $?: { url?: string } };
    return record.url || record.$?.url || null;
  }
  return null;
}

function looksLikeImage(url: string, type?: string) {
  if (type?.startsWith("image/")) return true;
  if (type && (type.startsWith("audio") || type.startsWith("video"))) return false;
  return /\.(jpe?g|png|webp|gif|avif)(\?|$)/i.test(url);
}

function cleanImage(raw: string | null, homepage: string, type?: string) {
  if (!raw) return null;
  const trimmed = decodeEntities(raw.trim());
  if (!trimmed || trimmed.startsWith("data:")) return null;
  try {
    const url = new URL(trimmed.replace(/ /g, "%20"), homepage);
    if (!/^https?:$/.test(url.protocol)) return null;
    const pathName = decodeURIComponent(url.pathname).toLowerCase();
    if (/(sprite|favicon|emoji|1x1|pixel)/.test(pathName)) return null;
    if (!looksLikeImage(url.toString(), type) && !/\/(wp-content|images|uploads|media)\//.test(pathName)) return null;
    return url.toString();
  } catch {
    return null;
  }
}

function imageFrom(item: RssItem, homepage: string) {
  const candidates: { url: string | null; type?: string }[] = [
    { url: attrUrl(item.mediaContent) },
    { url: attrUrl(item.mediaThumb) },
    { url: item.enclosure?.url ?? null, type: item.enclosure?.type },
  ];
  const html = `${item.content || ""} ${item.summary || ""}`;
  for (const match of html.matchAll(/<img[^>]+src=["']([^"']+)["']/gi)) {
    candidates.push({ url: match[1] });
  }
  for (const candidate of candidates) {
    const image = cleanImage(candidate.url, homepage, candidate.type);
    if (image) return image;
  }
  return null;
}

function toStory(item: RssItem, feed: FeedDef): Story | null {
  const title = cleanText(item.title || "");
  const link = item.link?.trim();
  if (!title || !link) return null;
  const published = new Date(item.isoDate || item.pubDate || "");
  if (Number.isNaN(published.getTime())) return null;
  const publishedAt = (published.getTime() > Date.now() + 36e5 ? new Date() : published).toISOString();
  const excerpt = excerptFrom(item);
  const categories = (item.categories ?? []).map((category) => cleanText(category)).filter(Boolean);
  const tagged = classify({ title, excerpt, categories, hint: feed.hint });
  return {
    id: storyId(link),
    title,
    url: link,
    excerpt,
    image: imageFrom(item, feed.homepage),
    sourceId: feed.sourceId,
    sourceName: feed.name,
    sourceHomepage: feed.homepage,
    country: feed.country,
    publishedAt,
    topic: tagged.topic,
    topics: tagged.topics,
    kidSafe: tagged.kidSafe,
  };
}

async function fetchFeed(feed: FeedDef): Promise<{ status: NewsBundle["statuses"][number]; items: Story[] }> {
  const name = feedLabel(feed);
  try {
    const response = await fetch(feed.url, {
      headers: {
        "User-Agent": USER_AGENT,
        Accept: "application/rss+xml, application/xml, text/xml;q=0.9, */*;q=0.8",
      },
      signal: AbortSignal.timeout(12_000),
      cache: "no-store",
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const xml = sanitizeXml(await response.text());
    if (!xml.includes("<rss") && !xml.includes("<feed")) throw new Error("Response was not a feed");
    const parsed = await parser.parseString(xml);
    const items = (parsed.items ?? [])
      .map((item) => toStory(item, feed))
      .filter((item): item is Story => Boolean(item))
      .sort((a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt))
      .slice(0, 25);
    return { status: { id: feed.id, name, ok: true, count: items.length }, items };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Feed failed";
    return { status: { id: feed.id, name, ok: false, count: 0, error: message.slice(0, 160) }, items: [] };
  }
}

async function pool<T, R>(items: T[], limit: number, task: (item: T) => Promise<R>) {
  const results = new Array<R>(items.length);
  let cursor = 0;
  async function worker() {
    for (;;) {
      const index = cursor;
      cursor += 1;
      if (index >= items.length) return;
      results[index] = await task(items[index]);
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, () => worker()));
  return results;
}

async function collect(): Promise<NewsBundle> {
  const active = FEEDS.filter((feed) => feed.enabled);
  const results = await pool(active, 6, fetchFeed);
  const items = dedupeStories(results.flatMap((result) => result.items))
    .sort((a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt))
    .slice(0, 160);
  return {
    items,
    statuses: results.map((result) => result.status),
    fetchedAt: new Date().toISOString(),
  };
}

function readDisk() {
  try {
    const parsed = JSON.parse(readFileSync(CACHE_PATH, "utf8")) as { at?: number; bundle?: NewsBundle };
    if (!parsed || typeof parsed.at !== "number" || !parsed.bundle?.items) return null;
    return { at: parsed.at, bundle: parsed.bundle };
  } catch {
    return null;
  }
}

function writeDisk(entry: { at: number; bundle: NewsBundle }) {
  try {
    mkdirSync(path.dirname(CACHE_PATH), { recursive: true });
    writeFileSync(CACHE_PATH, JSON.stringify(entry));
  } catch (error) {
    console.warn("Could not persist the news cache.", error);
  }
}

export async function loadNews(force = false): Promise<NewsBundle> {
  const now = Date.now();
  if (!memory) memory = readDisk();
  const maxAge = force ? SITE.minForceMs : SITE.refreshMs;
  if (memory && now - memory.at < maxAge) return memory.bundle;
  if (inflight) return inflight;
  inflight = collect()
    .then((bundle) => {
      memory = { at: Date.now(), bundle };
      writeDisk(memory);
      return bundle;
    })
    .catch((error: unknown) => {
      if (memory) return memory.bundle;
      throw error;
    })
    .finally(() => {
      inflight = null;
    });
  return inflight;
}

export function findStory(bundle: NewsBundle, id: string) {
  return bundle.items.find((item) => item.id === id) ?? null;
}
