import { TOPICS } from "./topics";
import {
  GENERATION_IDS,
  TOPIC_IDS,
  type GenerationId,
  type TopicId,
} from "./types";

export const GENERATIONS: {
  id: GenerationId;
  label: string;
  short: string;
  years: string;
  blurb: string;
}[] = [
  {
    id: "alpha",
    label: "Gen Alpha",
    short: "Alpha",
    years: "2013+",
    blurb: "Kid-safe. Sports, school, science, and fun stories. No gossip.",
  },
  {
    id: "z",
    label: "Gen Z",
    short: "Z",
    years: "1997–2012",
    blurb: "Celebrity, viral, music, entertainment, and sports.",
  },
  {
    id: "millennial",
    label: "Millennials",
    short: "Millennial",
    years: "1981–1996",
    blurb: "Business, tech, lifestyle, entertainment, and politics.",
  },
  {
    id: "x",
    label: "Gen X",
    short: "X",
    years: "1965–1980",
    blurb: "Politics, business, health, and the news that runs the country.",
  },
  {
    id: "boomer",
    label: "Boomers",
    short: "Boomer",
    years: "1946–1964",
    blurb: "A classic paper. Larger type, high contrast, politics, business, and health.",
  },
];

export const DEFAULT_WEIGHTS: Record<GenerationId, Record<TopicId, number>> = {
  alpha: {
    politics: 0,
    business: 0,
    sports: 3,
    entertainment: 2,
    tech: 2,
    world: 1,
    health: 2,
    education: 3,
    lifestyle: 1,
    gossip: 0,
    national: 2,
  },
  z: {
    politics: 1,
    business: 1,
    sports: 3,
    entertainment: 3,
    tech: 2,
    world: 1,
    health: 1,
    education: 2,
    lifestyle: 2,
    gossip: 3,
    national: 2,
  },
  millennial: {
    politics: 3,
    business: 3,
    sports: 2,
    entertainment: 2,
    tech: 3,
    world: 2,
    health: 2,
    education: 2,
    lifestyle: 3,
    gossip: 1,
    national: 2,
  },
  x: {
    politics: 3,
    business: 3,
    sports: 2,
    entertainment: 1,
    tech: 2,
    world: 2,
    health: 3,
    education: 2,
    lifestyle: 1,
    gossip: 0,
    national: 3,
  },
  boomer: {
    politics: 3,
    business: 3,
    sports: 2,
    entertainment: 1,
    tech: 1,
    world: 2,
    health: 3,
    education: 2,
    lifestyle: 1,
    gossip: 0,
    national: 3,
  },
};

export function isGeneration(value: string): value is GenerationId {
  return (GENERATION_IDS as readonly string[]).includes(value);
}

export function generationFromYear(year: number, nowYear = new Date().getFullYear()): GenerationId | null {
  if (!Number.isInteger(year) || year < 1920 || year > nowYear) return null;
  if (year >= 2013) return "alpha";
  if (year >= 1997) return "z";
  if (year >= 1981) return "millennial";
  if (year >= 1965) return "x";
  return "boomer";
}

export function generationMeta(id: GenerationId) {
  return GENERATIONS.find((generation) => generation.id === id)!;
}

export function fullWeights(
  generation: GenerationId,
  overrides?: Partial<Record<TopicId, number>> | null,
): Record<TopicId, number> {
  const weights = { ...DEFAULT_WEIGHTS[generation] };
  if (overrides) {
    for (const topic of TOPIC_IDS) {
      const value = overrides[topic];
      if (typeof value === "number" && value >= 0 && value <= 3) weights[topic] = value;
    }
  }
  if (generation === "alpha") weights.gossip = 0;
  return weights;
}

export const WEIGHT_LABELS = ["Hide", "Less", "Normal", "More"] as const;

export const TOPIC_FIELDS = TOPICS;
