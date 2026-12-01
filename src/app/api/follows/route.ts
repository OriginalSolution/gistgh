import { savePrefs } from "@/lib/account";
import { personById } from "@/lib/people";
import { readJson } from "@/lib/validators";
import { getViewer } from "@/lib/viewer";

export async function POST(request: Request) {
  const body = (await readJson(request)) as { personId?: unknown; following?: unknown } | null;
  const personId = typeof body?.personId === "string" ? body.personId : "";
  const following = body?.following === true;
  if (!personById(personId)) {
    return Response.json({ error: "That person is not on the list." }, { status: 400 });
  }
  const profile = await getViewer();
  if (profile.generation === "alpha" && !personById(personId)?.kidSafe) {
    return Response.json({ error: "That follow is hidden on the Gen Alpha front page." }, { status: 400 });
  }
  const current = profile.follows ?? [];
  const follows = following ? [...new Set([...current, personId])] : current.filter((id) => id !== personId);
  const result = await savePrefs({ follows, onboarded: profile.onboarded || profile.authenticated });
  if ("error" in result) return Response.json({ error: result.error }, { status: result.status });
  return Response.json({ ok: true, follows: result.prefs.follows });
}
