import { loadNews } from "../src/lib/aggregate";

async function main() {
  const bundle = await loadNews(true);
  const ok = bundle.statuses.filter((status) => status.ok);
  console.log(`Fetched ${bundle.fetchedAt}`);
  for (const status of bundle.statuses) {
    console.log(
      `${status.ok ? "OK " : "NO "} ${status.count.toString().padStart(3)}  ${status.name}${status.error ? ` — ${status.error}` : ""}`,
    );
  }
  const counts = new Map<string, number>();
  for (const item of bundle.items) counts.set(item.topic, (counts.get(item.topic) ?? 0) + 1);
  console.log("Stories", bundle.items.length, "sources ok", `${ok.length}/${bundle.statuses.length}`);
  console.log("Topics", Object.fromEntries([...counts.entries()].sort((a, b) => b[1] - a[1])));
  const outlets = new Set(bundle.items.map((item) => item.sourceId));
  console.log("Outlets", [...outlets].join(", "));
  if (ok.length < 5) {
    console.error("Fewer than 5 feeds answered.");
    process.exit(1);
  }
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
