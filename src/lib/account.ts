import { cookies } from "next/headers";

import { prisma } from "./db";
import { fullWeights, isGeneration } from "./generations";
import { sanitizeFollows } from "./people";
import { PREFS_COOKIE, parsePrefs } from "./prefs";
import { readSession } from "./session";
import { TOPIC_IDS, type GenerationId, type Prefs, type TopicId } from "./types";
import { isCountry } from "./countries";

export async function setPrefsCookie(prefs: Prefs) {
  const jar = await cookies();
  jar.set(PREFS_COOKIE, JSON.stringify(prefs), {
    httpOnly: false,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
  });
}

export async function clearAuthCookies() {
  const jar = await cookies();
  jar.delete(PREFS_COOKIE);
  jar.delete("bng_session");
}

async function replaceFollows(userId: string, follows: string[]) {
  await prisma.follow.deleteMany({ where: { userId } });
  if (follows.length === 0) return;
  await prisma.follow.createMany({ data: follows.map((personId) => ({ userId, personId })) });
}

async function replaceTopics(userId: string, weights: Record<TopicId, number>) {
  await prisma.$transaction([
    prisma.topicPreference.deleteMany({ where: { userId } }),
    prisma.topicPreference.createMany({
      data: TOPIC_IDS.map((topic) => ({
        userId,
        topic,
        weight: weights[topic],
      })),
    }),
  ]);
}

export async function savePrefs(input: {
  name?: string;
  generation?: GenerationId;
  mode?: "light" | "dark";
  country?: Prefs["country"];
  birthYear?: number | null;
  topics?: Partial<Record<TopicId, number>>;
  follows?: string[];
  onboarded?: boolean;
}) {
  const session = await readSession();
  if (session) {
    const user = await prisma.user.findUnique({
      where: { id: session.uid },
      include: { topics: true, follows: true },
    });
    if (!user || !isGeneration(user.generation) || !isCountry(user.country)) {
      return { error: "Sign in again.", status: 401 as const };
    }
    const generation = input.generation ?? user.generation;
    const mode = input.mode ?? (user.themeMode === "dark" ? "dark" : "light");
    const country = input.country ?? user.country;
    const current: Partial<Record<TopicId, number>> = {};
    for (const row of user.topics) current[row.topic as TopicId] = row.weight;
    const resetForGeneration = Boolean(input.generation && input.generation !== user.generation && !input.topics);
    const topics = input.topics ? { ...current, ...input.topics } : resetForGeneration ? null : current;
    const weights = fullWeights(generation, topics);
    await prisma.user.update({
      where: { id: user.id },
      data: {
        name: input.name ?? user.name,
        generation,
        themeMode: mode,
        country,
        birthYear: input.birthYear === undefined ? user.birthYear : input.birthYear,
      },
    });
    await replaceTopics(user.id, weights);
    const follows = input.follows
      ? sanitizeFollows(input.follows, generation)
      : user.follows.map((row) => row.personId);
    if (input.follows) await replaceFollows(user.id, follows);
    const prefs: Prefs = { generation, mode, country, topics: weights, follows, onboarded: true };
    await setPrefsCookie(prefs);
    return { prefs };
  }

  const jar = await cookies();
  const current = parsePrefs(jar.get(PREFS_COOKIE)?.value);
  const generation = input.generation === undefined ? current.generation : input.generation;
  const mode = input.mode === undefined ? current.mode : input.mode;
  const country = input.country ?? current.country;
  const resetForGeneration = Boolean(input.generation && input.generation !== current.generation && !input.topics);
  let topics = input.topics ? { ...(current.topics ?? {}), ...input.topics } : resetForGeneration ? null : current.topics;
  if (generation === "alpha" && topics) topics = { ...topics, gossip: 0 };
  const follows = input.follows ? sanitizeFollows(input.follows, generation) : current.follows;
  const onboarded = input.onboarded ?? current.onboarded;
  const prefs: Prefs = { generation, mode, country, topics, follows, onboarded };
  await setPrefsCookie(prefs);
  return { prefs };
}
