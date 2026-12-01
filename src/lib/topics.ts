import { TOPIC_IDS, type TopicId } from "./types";

export const TOPICS: { id: TopicId; label: string; short: string }[] = [
  { id: "politics", label: "Politics", short: "Politics" },
  { id: "business", label: "Business", short: "Business" },
  { id: "sports", label: "Sports", short: "Sports" },
  { id: "entertainment", label: "Entertainment", short: "Entertainment" },
  { id: "tech", label: "Tech", short: "Tech" },
  { id: "world", label: "World", short: "World" },
  { id: "health", label: "Health", short: "Health" },
  { id: "education", label: "Education", short: "Education" },
  { id: "lifestyle", label: "Lifestyle", short: "Lifestyle" },
  { id: "gossip", label: "Social / viral", short: "Social" },
  { id: "national", label: "Ghana", short: "Ghana" },
];

export function isTopic(value: string): value is TopicId {
  return (TOPIC_IDS as readonly string[]).includes(value);
}

export function topicLabel(id: TopicId) {
  return TOPICS.find((topic) => topic.id === id)?.label ?? id;
}
