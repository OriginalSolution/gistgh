import { createHash } from "node:crypto";

import type { Story } from "./types";

const STOP = new Set([
  "ghana",
  "with",
  "from",
  "after",
  "over",
  "into",
  "this",
  "that",
  "have",
  "been",
  "will",
  "your",
  "says",
  "said",
  "about",
  "their",
  "they",
  "them",
  "were",
  "was",
  "are",
  "for",
  "and",
  "the",
  "new",
  "has",
  "had",
  "his",
  "her",
  "its",
  "who",
  "what",
  "when",
]);

export function canonicalUrl(raw: string) {
  try {
    const url = new URL(raw.trim());
    url.hash = "";
    for (const key of [...url.searchParams.keys()]) {
      if (key.startsWith("utm_") || ["fbclid", "gclid", "mc_cid", "mc_eid", "feature", "ref"].includes(key)) {
        url.searchParams.delete(key);
      }
    }
    url.hostname = url.hostname.replace(/^www\./, "").toLowerCase();
    url.protocol = "https:";
    if (url.pathname !== "/") url.pathname = url.pathname.replace(/\/+$/, "");
    return url.toString();
  } catch {
    return raw.trim().toLowerCase();
  }
}

export function storyId(url: string) {
  return createHash("sha1").update(canonicalUrl(url)).digest("hex").slice(0, 16);
}

export function fingerprint(title: string) {
  const words = title
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((word) => word.length > 3 && !STOP.has(word));
  if (words.length < 4) return null;
  return words.slice(0, 8).join(" ");
}

function prefer(current: Story, next: Story) {
  if (Boolean(current.image) !== Boolean(next.image)) return current.image ? current : next;
  return new Date(current.publishedAt).getTime() >= new Date(next.publishedAt).getTime() ? current : next;
}

export function dedupeStories(stories: Story[]) {
  const parent = stories.map((_, index) => index);
  const find = (index: number): number => {
    let cursor = index;
    while (parent[cursor] !== cursor) {
      parent[cursor] = parent[parent[cursor]];
      cursor = parent[cursor];
    }
    return cursor;
  };
  const unite = (a: number, b: number) => {
    const left = find(a);
    const right = find(b);
    if (left !== right) parent[right] = left;
  };

  const byId = new Map<string, number>();
  const byFingerprint = new Map<string, number>();
  stories.forEach((story, index) => {
    const idHit = byId.get(story.id);
    if (idHit !== undefined) unite(index, idHit);
    byId.set(story.id, index);
    const print = fingerprint(story.title);
    if (!print) return;
    const printHit = byFingerprint.get(print);
    if (printHit !== undefined) unite(index, printHit);
    byFingerprint.set(print, index);
  });

  const groups = new Map<number, Story>();
  stories.forEach((story, index) => {
    const root = find(index);
    const current = groups.get(root);
    groups.set(root, current ? prefer(current, story) : story);
  });
  return [...groups.values()];
}
