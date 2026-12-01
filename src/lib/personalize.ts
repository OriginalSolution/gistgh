import { fullWeights } from "./generations";
import { followedInStory } from "./people";
import type { Story, TopicId, ViewerProfile } from "./types";

export function timeAgo(iso: string, nowIso: string) {
  const delta = new Date(nowIso).getTime() - new Date(iso).getTime();
  const minutes = Math.max(0, Math.round(delta / 60000));
  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.round(hours / 24);
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days}d ago`;
  const date = new Date(iso);
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${date.getUTCDate()} ${months[date.getUTCMonth()]}`;
}

function scoreOf(story: Story, weights: Record<TopicId, number>, now: number, followed: boolean) {
  const ageHours = Math.max(0, (now - new Date(story.publishedAt).getTime()) / 36e5);
  const recency = Math.exp(-ageHours / 14);
  const weight = weights[story.topic] ?? 1;
  let score = recency * (0.42 + 0.58 * (weight / 3));
  if (story.topics.includes("national")) score *= 1 + 0.12 * ((weights.national ?? 0) / 3);
  if (story.image) score *= 1.03;
  if (followed) score *= 1.9;
  return score;
}

export function personalize(items: Story[], profile: ViewerProfile, nowIso: string) {
  const edition = items.filter((item) => item.country === profile.country);
  const now = new Date(nowIso).getTime();
  const followed = (item: Story) => followedInStory(item.title, item.excerpt, profile.follows, profile.generation).length > 0;
  if (!profile.generation) {
    return [...edition].sort((a, b) => {
      const boost = Number(followed(b)) - Number(followed(a));
      return boost || +new Date(b.publishedAt) - +new Date(a.publishedAt);
    });
  }
  const weights = fullWeights(profile.generation, profile.topics);
  return edition
    .filter((item) => {
      if (profile.generation === "alpha" && !item.kidSafe) return false;
      return (weights[item.topic] ?? 0) > 0;
    })
    .map((item) => ({ item, score: scoreOf(item, weights, now, followed(item)) }))
    .sort((a, b) => b.score - a.score || +new Date(b.item.publishedAt) - +new Date(a.item.publishedAt))
    .map((entry) => entry.item);
}

export function breakingStories(items: Story[], nowIso: string) {
  const now = new Date(nowIso).getTime();
  const fresh = items.filter((item) => now - new Date(item.publishedAt).getTime() < 6 * 36e5);
  const pool = fresh.length >= 4 ? fresh : items;
  return [...pool].sort((a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt)).slice(0, 8);
}
