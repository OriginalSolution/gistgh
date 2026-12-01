import { clearAuthCookies } from "@/lib/account";

export async function POST() {
  await clearAuthCookies();
  return Response.json({ ok: true });
}
