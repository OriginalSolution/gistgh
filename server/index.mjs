import { createServer } from "node:http";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const dataDir = join(root, "data");
const prefsFile = join(dataDir, "prefs.json");
const port = Number(process.env.PORT || 8787);

const FEEDS = [
  ["MyJoyOnline", "https://www.myjoyonline.com/feed/"],
  ["Graphic Online", "https://www.graphic.com.gh/rss.xml"],
  ["3News", "https://3news.com/feed/"],
];

let cache = { at: 0, items: [] };

function decode(value) {
  return value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/<[^>]+>/g, "")
    .trim();
}

function storiesFrom(xml, source) {
  const chunks = xml.split(/<item[\s>]/i).slice(1);
  return chunks.slice(0, 12).map((chunk, index) => {
    const title = decode((chunk.match(/<title>([\s\S]*?)<\/title>/i) || [])[1] || "Headline");
    const link = decode((chunk.match(/<link>([\s\S]*?)<\/link>/i) || [])[1] || "");
    const date = decode((chunk.match(/<pubDate>([\s\S]*?)<\/pubDate>/i) || [])[1] || "");
    const image =
      (chunk.match(/<enclosure[^>]+url=["']([^"']+)["']/i) || [])[1] ||
      (chunk.match(/<media:content[^>]+url=["']([^"']+)["']/i) || [])[1] ||
      (chunk.match(/<media:thumbnail[^>]+url=["']([^"']+)["']/i) || [])[1] ||
      (chunk.match(/<img[^>]+src=["']([^"']+)["']/i) || [])[1] ||
      "";
    const safeImage = image ? encodeURI(image) : "";
    return {
      id: `${source}-${index}-${title.slice(0, 24)}`,
      title,
      source,
      url: link,
      image: safeImage,
      publishedAt: date ? new Date(date).toISOString() : new Date().toISOString(),
      topic: /sport/i.test(title) ? "sports" : /business|cedi|bank/i.test(title) ? "business" : "national",
    };
  });
}

async function loadNews() {
  if (Date.now() - cache.at < 5 * 60 * 1000 && cache.items.length) return cache.items;
  const batches = await Promise.all(
    FEEDS.map(async ([source, url]) => {
      try {
        const response = await fetch(url, { headers: { "user-agent": "GistGH/0.1" } });
        if (!response.ok) return [];
        return storiesFrom(await response.text(), source);
      } catch {
        return [];
      }
    }),
  );
  const items = batches.flat().sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));
  if (items.length) cache = { at: Date.now(), items };
  return items;
}

async function readPrefs() {
  try {
    return JSON.parse(await readFile(prefsFile, "utf8"));
  } catch {
    return {};
  }
}

function send(res, code, body) {
  const payload = JSON.stringify(body);
  res.writeHead(code, {
    "content-type": "application/json",
    "access-control-allow-origin": "*",
    "access-control-allow-headers": "content-type",
  });
  res.end(payload);
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url || "/", "http://127.0.0.1");
  if (req.method === "OPTIONS") {
    res.writeHead(204, { "access-control-allow-origin": "*", "access-control-allow-headers": "content-type", "access-control-allow-methods": "GET,POST,OPTIONS" });
    res.end();
    return;
  }
  if (url.pathname === "/api/health") return send(res, 200, { ok: true, name: "GistGH" });
  if (url.pathname === "/api/news") {
    const items = await loadNews();
    return send(res, 200, { items, offline: items.length === 0 });
  }
  if (url.pathname === "/api/prefs" && req.method === "GET") return send(res, 200, await readPrefs());
  if (url.pathname === "/api/prefs" && req.method === "POST") {
    const raw = await new Promise((resolve) => {
      let data = "";
      req.on("data", (chunk) => (data += chunk));
      req.on("end", () => resolve(data));
    });
    const body = JSON.parse(raw || "{}");
    await mkdir(dataDir, { recursive: true });
    const next = { ...(await readPrefs()), ...body };
    await writeFile(prefsFile, JSON.stringify(next, null, 2));
    return send(res, 200, next);
  }
  send(res, 404, { error: "not found" });
});

server.listen(port, "127.0.0.1", () => {
  console.log(`GistGH API on http://127.0.0.1:${port}`);
});
