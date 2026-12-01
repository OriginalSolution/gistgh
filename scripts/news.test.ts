import assert from "node:assert/strict";

import { classify } from "../src/lib/classify";
import { mentionsPerson, personById, suggestedPeople } from "../src/lib/people";
import { canonicalUrl, dedupeStories, storyId } from "../src/lib/dedupe";
import { generationFromYear } from "../src/lib/generations";
import { personalize } from "../src/lib/personalize";
import type { Story, ViewerProfile } from "../src/lib/types";

assert.equal(generationFromYear(2014, 2026), "alpha");
assert.equal(generationFromYear(2000, 2026), "z");
assert.equal(generationFromYear(1990, 2026), "millennial");
assert.equal(generationFromYear(1975, 2026), "x");
assert.equal(generationFromYear(1955, 2026), "boomer");
assert.equal(generationFromYear(1940, 2026), "boomer");

assert.equal(classify({ title: "Sarkodie album drops in Accra", excerpt: "A new song.", categories: [] }).topic, "entertainment");
assert.equal(
  classify({ title: "TikTok video of the minister goes viral", excerpt: "The clip spread overnight.", categories: ["News"] }).topic,
  "gossip",
);
assert.equal(
  classify({ title: "Black Queens move up the FIFA ranking", excerpt: "Ghana won.", categories: ["Football"] }).topic,
  "sports",
);
assert.equal(classify({ title: "BoG holds the cedi steady", excerpt: "The bank met today.", categories: [] }).topic, "business");
assert.equal(
  classify({
    title: "Priscilla announces second pregnancy",
    excerpt: "The couple shared the news.",
    categories: ["Showbiz News"],
    hint: "entertainment",
  }).topic,
  "gossip",
);
assert.equal(classify({ title: "Students build a new skill", excerpt: "A campus science fair.", categories: [] }).kidSafe, true);

const base = {
  url: "https://example.com/story",
  excerpt: "Excerpt",
  image: null,
  sourceId: "demo",
  sourceName: "Demo",
  sourceHomepage: "https://example.com",
  country: "gh" as const,
  topics: [] as Story["topics"],
  kidSafe: true,
};

function story(patch: Partial<Story> & Pick<Story, "id" | "title" | "topic" | "publishedAt">): Story {
  return { ...base, topics: [patch.topic], ...patch };
}

const now = "2026-12-01T17:00:00.000Z";
const profile = (generation: ViewerProfile["generation"]): ViewerProfile => ({
  userId: null,
  name: null,
  generation,
  mode: "light",
  country: "gh",
  topics: null,
  follows: [],
  onboarded: true,
  authenticated: false,
});

const sports = story({ id: "s", title: "Black Stars train in Accra before the friendly", topic: "sports", publishedAt: "2026-12-01T16:00:00.000Z", image: "https://example.com/a.jpg" });
const politics = story({ id: "p", title: "Parliament debates the new budget bill today", topic: "politics", publishedAt: "2026-12-01T16:00:00.000Z" });
const gossip = story({ id: "g", title: "Celebrity feud spills onto Instagram", topic: "gossip", publishedAt: "2026-12-01T16:30:00.000Z", kidSafe: false });
const crime = story({ id: "c", title: "Two people killed in a robbery", topic: "national", publishedAt: "2026-12-01T16:40:00.000Z", kidSafe: false, topics: ["national"] });

const zRanked = personalize([politics, sports], profile("z"), now);
assert.equal(zRanked[0]?.topic, "sports");
const alpha = personalize([sports, gossip, crime], profile("alpha"), now);
assert.deepEqual(alpha.map((item) => item.id), ["s"]);
const generic = personalize([politics, sports], profile(null), now);
assert.equal(generic[0]?.id, "p");

const first = story({ id: storyId("https://www.example.com/a?utm_source=x"), title: "Bank of Ghana meets customers over the new notes", topic: "business", publishedAt: "2026-12-01T12:00:00.000Z", url: "https://www.example.com/a?utm_source=x" });
const second = story({ id: storyId("https://example.com/a"), title: "Bank of Ghana meets customers over the new notes today", topic: "business", publishedAt: "2026-12-01T15:00:00.000Z", url: "https://example.com/a", image: "https://example.com/note.jpg" });
assert.equal(canonicalUrl(first.url), canonicalUrl(second.url));
const deduped = dedupeStories([first, second]);
assert.equal(deduped.length, 1);
assert.equal(deduped[0]?.image, second.image);

const shatta = personById("shatta-wale");
const kudus = personById("mohammed-kudus");
assert.ok(shatta && mentionsPerson("Shatta Wale announces a new song", "The artist spoke in Accra.", shatta));
assert.ok(kudus && mentionsPerson("Kudus scores again", "", kudus));
assert.ok(shatta && !mentionsPerson("Students build a new skill", "Campus science fair.", shatta));
assert.ok(suggestedPeople("alpha").every((person) => person.kidSafe));
assert.ok(suggestedPeople("z").some((person) => person.id === "black-sherif"));
assert.ok(suggestedPeople("millennial").some((person) => person.id === "sarkodie"));
assert.ok(suggestedPeople("boomer").some((person) => person.id === "daddy-lumba"));
const followed = personalize(
  [politics, sports],
  { ...profile("z"), follows: [] },
  now,
);
assert.equal(followed[0]?.topic, "sports");

console.log("news tests passed");
