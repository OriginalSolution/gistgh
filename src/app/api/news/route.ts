import { loadNews } from "@/lib/aggregate";

export async function GET(request: Request) {
  const force = new URL(request.url).searchParams.get("refresh") === "1";
  const bundle = await loadNews(force);
  return Response.json(bundle, { headers: { "Cache-Control": "no-store" } });
}
