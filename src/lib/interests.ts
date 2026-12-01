import { DEFAULT_WEIGHTS, fullWeights } from "./generations";
import type { GenerationId, TopicId } from "./types";

export const INTERESTS: { id: string; label: string; topic: TopicId }[] = [
  { id: "politics", label: "Politics", topic: "politics" },
  { id: "business", label: "Business", topic: "business" },
  { id: "sports", label: "Sports", topic: "sports" },
  { id: "music", label: "Music", topic: "entertainment" },
  { id: "entertainment", label: "Entertainment", topic: "entertainment" },
  { id: "fashion", label: "Fashion", topic: "lifestyle" },
  { id: "food", label: "Food", topic: "lifestyle" },
  { id: "religion", label: "Religion", topic: "lifestyle" },
  { id: "lifestyle", label: "Lifestyle", topic: "lifestyle" },
  { id: "tech", label: "Tech", topic: "tech" },
  { id: "gossip", label: "Gossip", topic: "gossip" },
  { id: "health", label: "Health", topic: "health" },
  { id: "education", label: "School", topic: "education" },
];

export function defaultInterests(generation: GenerationId) {
  const weights = DEFAULT_WEIGHTS[generation];
  return INTERESTS.filter((interest) => {
    if (generation === "alpha" && interest.topic === "gossip") return false;
    return weights[interest.topic] >= 2;
  }).map((interest) => interest.id);
}

export function weightsFromInterests(generation: GenerationId, selected: string[]) {
  const weights = fullWeights(generation);
  const chosen = new Set(selected);
  const covered = new Set<TopicId>();
  for (const interest of INTERESTS) covered.add(interest.topic);
  for (const topic of covered) {
    const on = INTERESTS.some((interest) => interest.topic === topic && chosen.has(interest.id));
    if (generation === "alpha" && topic === "gossip") {
      weights.gossip = 0;
      continue;
    }
    weights[topic] = on ? 3 : 0;
  }
  return weights;
}
