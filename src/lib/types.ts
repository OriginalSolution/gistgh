export const TOPIC_IDS = [
  "politics",
  "business",
  "sports",
  "entertainment",
  "tech",
  "world",
  "health",
  "education",
  "lifestyle",
  "gossip",
  "national",
] as const;

export type TopicId = (typeof TOPIC_IDS)[number];

export const GENERATION_IDS = ["boomer", "x", "millennial", "z", "alpha"] as const;

export type GenerationId = (typeof GENERATION_IDS)[number];

export type Mode = "light" | "dark";

export const COUNTRY_CODES = ["gh", "ng", "ke", "za"] as const;

export type CountryCode = (typeof COUNTRY_CODES)[number];

export type Story = {
  id: string;
  title: string;
  url: string;
  excerpt: string;
  image: string | null;
  sourceId: string;
  sourceName: string;
  sourceHomepage: string;
  country: CountryCode;
  publishedAt: string;
  topic: TopicId;
  topics: TopicId[];
  kidSafe: boolean;
};

export type SourceStatus = {
  id: string;
  name: string;
  ok: boolean;
  count: number;
  error?: string;
};

export type NewsBundle = {
  items: Story[];
  statuses: SourceStatus[];
  fetchedAt: string;
};

export type TopicWeights = Partial<Record<TopicId, number>>;

export type ViewerProfile = {
  userId: string | null;
  name: string | null;
  generation: GenerationId | null;
  mode: Mode | null;
  country: CountryCode;
  topics: TopicWeights | null;
  follows: string[];
  onboarded: boolean;
  authenticated: boolean;
};

export type Prefs = {
  generation: GenerationId | null;
  mode: Mode | null;
  country: CountryCode;
  topics: TopicWeights | null;
  follows: string[];
  onboarded: boolean;
};
