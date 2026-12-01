import bcrypt from "bcryptjs";
import { cookies } from "next/headers";

import { setPrefsCookie } from "@/lib/account";
import { isCountry } from "@/lib/countries";
import { prisma } from "@/lib/db";
import { fullWeights, isGeneration } from "@/lib/generations";
import { sealSession, SESSION_COOKIE, sessionCookieOptions } from "@/lib/session";
import type { TopicId } from "@/lib/types";
import { isTopic } from "@/lib/topics";
import { loginSchema, normalizePhone, readJson } from "@/lib/validators";

export async function POST(request: Request) {
  const parsed = loginSchema.safeParse(await readJson(request));
  if (!parsed.success) {
    return Response.json({ error: parsed.error.issues[0]?.message ?? "Check the form." }, { status: 400 });
  }
  const identifier = parsed.data.identifier.trim();
  const user = identifier.includes("@")
    ? await prisma.user.findUnique({ where: { email: identifier.toLowerCase() }, include: { topics: true, follows: true } })
    : await prisma.user.findUnique({ where: { phone: normalizePhone(identifier) }, include: { topics: true, follows: true } });
  if (!user || !(await bcrypt.compare(parsed.data.password, user.passwordHash))) {
    return Response.json({ error: "Those details don't match." }, { status: 401 });
  }
  if (!isGeneration(user.generation) || !isCountry(user.country)) {
    return Response.json({ error: "This account needs to be set up again." }, { status: 409 });
  }
  const topics: Partial<Record<TopicId, number>> = {};
  for (const row of user.topics) {
    if (isTopic(row.topic)) topics[row.topic] = row.weight;
  }
  const jar = await cookies();
  jar.set(SESSION_COOKIE, sealSession(user.id), sessionCookieOptions());
  await setPrefsCookie({
    generation: user.generation,
    mode: user.themeMode === "dark" ? "dark" : "light",
    country: user.country,
    topics: fullWeights(user.generation, topics),
    follows: user.follows.map((row) => row.personId),
    onboarded: true,
  });
  return Response.json({ ok: true });
}
