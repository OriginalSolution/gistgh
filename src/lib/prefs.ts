import { isCountry } from "./countries";
import { isGeneration } from "./generations";
import { sanitizeFollows } from "./people";
import { isTopic } from "./topics";
import type { Prefs, TopicId } from "./types";

export const PREFS_COOKIE = "bng_prefs";

export function emptyPrefs(): Prefs {
  return { generation: null, mode: null, country: "gh", topics: null, follows: [], onboarded: false };
}

export function sanitizeTopics(input: unknown): Partial<Record<TopicId, number>> | null {
  if (!input || typeof input !== "object") return null;
  const topics: Partial<Record<TopicId, number>> = {};
  for (const [key, value] of Object.entries(input)) {
    if (!isTopic(key)) continue;
    const weight = typeof value === "number" ? value : Number(value);
    if (!Number.isInteger(weight) || weight < 0 || weight > 3) continue;
    topics[key] = weight;
  }
  return Object.keys(topics).length ? topics : null;
}

export function parsePrefs(raw: string | undefined | null): Prefs {
  if (!raw) return emptyPrefs();
  try {
    const data = JSON.parse(raw) as Partial<Prefs>;
    return {
      generation: typeof data.generation === "string" && isGeneration(data.generation) ? data.generation : null,
      mode: data.mode === "light" || data.mode === "dark" ? data.mode : null,
      country: typeof data.country === "string" && isCountry(data.country) ? data.country : "gh",
      topics: sanitizeTopics(data.topics),
      follows: sanitizeFollows(data.follows, typeof data.generation === "string" && isGeneration(data.generation) ? data.generation : null),
      onboarded: data.onboarded === true,
    };
  } catch {
    return emptyPrefs();
  }
}
