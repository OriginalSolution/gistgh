import { Prisma } from "@prisma/client";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";

import { setPrefsCookie } from "@/lib/account";
import { prisma } from "@/lib/db";
import { fullWeights } from "@/lib/generations";
import { sanitizeFollows } from "@/lib/people";
import { PREFS_COOKIE, parsePrefs } from "@/lib/prefs";
import { sealSession, SESSION_COOKIE, sessionCookieOptions } from "@/lib/session";
import { TOPIC_IDS } from "@/lib/types";
import { normalizeEmail, normalizePhone, readJson, signupSchema } from "@/lib/validators";

export async function POST(request: Request) {
  const parsed = signupSchema.safeParse(await readJson(request));
  if (!parsed.success) {
    return Response.json({ error: parsed.error.issues[0]?.message ?? "Check the form." }, { status: 400 });
  }
  const email = normalizeEmail(parsed.data.email);
  const phoneRaw = normalizePhone(parsed.data.phone ?? "");
  const phone = phoneRaw.length >= 8 ? phoneRaw : null;
  const jar = await cookies();
  const saved = parsePrefs(jar.get(PREFS_COOKIE)?.value);
  const weights =
    saved.generation === parsed.data.generation && saved.topics
      ? fullWeights(parsed.data.generation, saved.topics)
      : fullWeights(parsed.data.generation);
  const follows = sanitizeFollows(saved.follows, parsed.data.generation);
  const mode = saved.mode === "dark" ? "dark" : "light";
  try {
    const user = await prisma.user.create({
      data: {
        name: parsed.data.name,
        email,
        phone,
        passwordHash: await bcrypt.hash(parsed.data.password, 10),
        birthYear: parsed.data.birthYear ?? null,
        generation: parsed.data.generation,
        themeMode: mode,
        country: saved.country || "gh",
        topics: {
          create: TOPIC_IDS.map((topic) => ({ topic, weight: weights[topic] })),
        },
        follows: {
          create: follows.map((personId) => ({ personId })),
        },
      },
    });
    jar.set(SESSION_COOKIE, sealSession(user.id), sessionCookieOptions());
    await setPrefsCookie({
      generation: parsed.data.generation,
      mode,
      country: saved.country || "gh",
      topics: weights,
      follows,
      onboarded: true,
    });
    return Response.json({ ok: true });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      return Response.json({ error: "An account with that email or phone already exists." }, { status: 409 });
    }
    console.error(error);
    return Response.json({ error: "Could not create the account." }, { status: 500 });
  }
}
