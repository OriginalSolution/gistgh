import { savePrefs } from "@/lib/account";
import { prefsSchema, readJson } from "@/lib/validators";

export async function PATCH(request: Request) {
  const parsed = prefsSchema.safeParse(await readJson(request));
  if (!parsed.success) {
    return Response.json({ error: parsed.error.issues[0]?.message ?? "Check the form." }, { status: 400 });
  }
  const result = await savePrefs(parsed.data);
  if ("error" in result) return Response.json({ error: result.error }, { status: result.status });
  return Response.json({ ok: true, prefs: result.prefs });
}
