import type { TopicId } from "./types";

const KEYWORDS: Record<Exclude<TopicId, "national">, string[]> = {
  gossip: [
    "gossip",
    "went viral",
    "viral video",
    "tiktok",
    "instagram",
    "scandal",
    "affair",
    "cheating",
    "breakup",
    "break-up",
    "divorce",
    "leaked",
    "feud",
    "blogger",
    "boyfriend",
    "girlfriend",
    "dating",
    "is pregnant",
    "announces pregnancy",
    "second pregnancy",
  ],
  entertainment: [
    "entertainment",
    "showbiz",
    "music",
    "song",
    "album",
    "movie",
    "film",
    "concert",
    "festival",
    "award",
    "gospel",
    "cinema",
    "actor",
    "actress",
    "rapper",
    "singer",
    "nollywood",
    "kumawood",
    "dancehall",
  ],
  sports: [
    "sport",
    "football",
    "soccer",
    "premier league",
    "black stars",
    "black queens",
    "black wunders",
    "black wonders",
    "gfa",
    "boxing",
    "athletics",
    "olympic",
    "tennis",
    "fifa",
    "afcon",
    "world cup",
    "hearts of oak",
    "kotoko",
    "goalkeeper",
    "coach",
  ],
  politics: [
    "politic",
    "election",
    "parliament",
    "minister",
    "president",
    "government",
    "mahama",
    "bawumia",
    "ndc",
    "npp",
    "galamsey",
    "assembly",
  ],
  business: [
    "business",
    "bank",
    "cedi",
    "inflation",
    "economy",
    "economic",
    "finance",
    "tax",
    "imf",
    "bog",
    "investment",
    "budget",
    "trade",
    "stock",
  ],
  tech: [
    "tech",
    "digital",
    "cyber",
    "software",
    "artificial intelligence",
    "startup",
    "telecom",
    "smartphone",
    "internet",
    "mtn",
    "telecel",
    "airteltigo",
  ],
  world: [
    "united states",
    "united nations",
    "white house",
    "foreign minister",
    "embassy",
  ],
  health: [
    "health",
    "hospital",
    "malaria",
    "doctor",
    "nurse",
    "nhis",
    "vaccine",
    "disease",
    "cancer",
    "cholera",
    "clinic",
  ],
  education: [
    "school",
    "student",
    "university",
    "waec",
    "bece",
    "wassce",
    "teacher",
    "scholarship",
    "campus",
    "science",
    "exam",
  ],
  lifestyle: ["fashion", "recipe", "travel", "tourism", "fitness", "wedding", "culture", "food"],
};

const ALPHA_BLOCK =
  /\b(sex|sexual|nude|naked|porn|prostitution|rape|incest|affair|cocaine|heroin|narcotics?|cannabis|marijuana|tramadol|murder(?:ed)?|killed|killing|suicide|kidnap(?:ped)?|abduct(?:ed|ion)?|stabbed|gunmen|gunman|robbery|scandal|terror(?:ist|ism)?|massacre|genocide|pregnan\w*|divorce)\b/i;

const NATIONAL =
  /\b(ghana|accra|kumasi|tamale|takoradi|cape coast|sunyani|hohoe|koforidua|wa)\b/i;

function mapCategory(category: string): TopicId | null {
  const value = category.toLowerCase();
  if (/gossip|viral/.test(value)) return "gossip";
  if (/politic|parliament|election|governance/.test(value)) return "politics";
  if (/business|financ|econom|bank|market/.test(value)) return "business";
  if (/sport|football|soccer|athlet|boxing/.test(value)) return "sports";
  if (/showbiz|entertainment|music|celebrity|movie|cinema|radio & tv/.test(value)) return "entertainment";
  if (/tech|digital|innovati|science/.test(value)) return "tech";
  if (/health|medic|hospital/.test(value)) return "health";
  if (/educat|school|campus/.test(value)) return "education";
  if (/world|international|foreign/.test(value)) return "world";
  if (/lifestyle|fashion|food|travel|culture|tourism/.test(value)) return "lifestyle";
  return null;
}

export function classify(input: {
  title: string;
  excerpt: string;
  categories: string[];
  hint?: TopicId;
}): { topic: TopicId; topics: TopicId[]; kidSafe: boolean } {
  const text = `${input.title} ${input.excerpt} ${input.categories.join(" ")}`.toLowerCase();
  const scores = new Map<Exclude<TopicId, "national">, number>();
  (Object.keys(KEYWORDS) as Exclude<TopicId, "national">[]).forEach((topic) => scores.set(topic, 0));

  for (const topic of Object.keys(KEYWORDS) as Exclude<TopicId, "national">[]) {
    for (const keyword of KEYWORDS[topic]) {
      if (keyword.length <= 3) {
        const pattern = new RegExp(`\\b${keyword}\\b`, "i");
        if (pattern.test(text)) scores.set(topic, (scores.get(topic) ?? 0) + 3);
      } else if (text.includes(keyword)) {
        scores.set(topic, (scores.get(topic) ?? 0) + (keyword.length > 10 ? 4 : 3));
      }
    }
  }

  for (const category of input.categories) {
    const mapped = mapCategory(category);
    if (mapped && mapped !== "national") {
      scores.set(mapped, (scores.get(mapped) ?? 0) + 4);
    }
  }

  if (input.hint && input.hint !== "national") {
    scores.set(input.hint, (scores.get(input.hint) ?? 0) + 2);
  }

  let best: TopicId = input.hint && input.hint !== "gossip" ? input.hint : "national";
  let bestScore = input.hint && input.hint !== "gossip" ? 0 : -1;
  for (const [topic, score] of scores) {
    if (score > bestScore) {
      best = topic;
      bestScore = score;
    }
  }
  if (bestScore <= 0) best = input.hint ?? "national";

  if (
    best === "entertainment" &&
    /pregnan|divorce|boyfriend|girlfriend|dating|breakup|break-up|romance/.test(text)
  ) {
    best = "gossip";
  }

  const topics: TopicId[] = [best];
  if (NATIONAL.test(text) && best !== "national") topics.push("national");
  const kidSafe = best !== "gossip" && !ALPHA_BLOCK.test(`${input.title} ${input.excerpt}`);
  return { topic: best, topics, kidSafe };
}
