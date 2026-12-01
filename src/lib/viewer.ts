import { cookies } from "next/headers";

import { isCountry } from "./countries";
import { prisma } from "./db";
import { isGeneration } from "./generations";
import { PREFS_COOKIE, parsePrefs } from "./prefs";
import { readSession } from "./session";
import { isTopic } from "./topics";
import type { Mode, TopicId, ViewerProfile } from "./types";

export type ViewerOverrides = {
  generation?: string | null;
  mode?: string | null;
  country?: string | null;
};

export async function getViewer(overrides: ViewerOverrides = {}): Promise<ViewerProfile> {
  const jar = await cookies();
  const prefs = parsePrefs(jar.get(PREFS_COOKIE)?.value);
  let profile: ViewerProfile = {
    userId: null,
    name: null,
    generation: prefs.generation,
    mode: prefs.mode,
    country: prefs.country,
    topics: prefs.topics,
    follows: prefs.follows,
    onboarded: prefs.onboarded,
    authenticated: false,
  };

  const session = await readSession();
  if (session) {
    const user = await prisma.user.findUnique({
      where: { id: session.uid },
      include: { topics: true, follows: true },
    });
    if (user && isGeneration(user.generation) && isCountry(user.country)) {
      const topics: Partial<Record<TopicId, number>> = {};
      for (const row of user.topics) {
        if (isTopic(row.topic)) topics[row.topic] = row.weight;
      }
      profile = {
        userId: user.id,
        name: user.name,
        generation: user.generation,
        mode: user.themeMode === "dark" ? "dark" : "light",
        country: user.country,
        topics,
        follows: user.follows.map((row) => row.personId),
        onboarded: true,
        authenticated: true,
      };
    }
  }

  if (overrides.generation && isGeneration(overrides.generation)) profile = { ...profile, generation: overrides.generation };
  if (overrides.mode === "light" || overrides.mode === "dark") profile = { ...profile, mode: overrides.mode as Mode };
  if (overrides.country && isCountry(overrides.country)) profile = { ...profile, country: overrides.country };
  return profile;
}

export function overridesFromQuery(query: Record<string, string | string[] | undefined>): ViewerOverrides {
  const first = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value) ?? null;
  return {
    generation: first(query.as),
    mode: first(query.mode),
    country: first(query.country),
  };
}
