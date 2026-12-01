import type { PersonPhoto } from "./people-photos";
import type { GenerationId } from "./types";

export type PersonCategory = "music" | "politics" | "sports" | "faith" | "business" | "screen" | "kids";

export type Person = {
  id: string;
  name: string;
  aliases: string[];
  category: PersonCategory;
  /** Generations that should see this person in the suggested row. Search can still find them. */
  generations: GenerationId[];
  kidSafe: boolean;
  /** Optional override. Leave imageUrl empty until a free or permitted photo is ready. */
  imageUrl?: string | null;
  credit?: PersonPhoto | null;
};

export const PEOPLE: Person[] = [
  { id: "shatta-wale", name: "Shatta Wale", aliases: ["Shatta", "Shatta Wale"], category: "music", generations: ["z", "millennial"], kidSafe: false },
  { id: "sarkodie", name: "Sarkodie", aliases: ["Sarkodie", "Sark"], category: "music", generations: ["millennial", "z"], kidSafe: false },
  { id: "stonebwoy", name: "Stonebwoy", aliases: ["Stonebwoy", "1GAD"], category: "music", generations: ["millennial", "z"], kidSafe: false },
  { id: "black-sherif", name: "Black Sherif", aliases: ["Black Sherif", "Blacko"], category: "music", generations: ["z"], kidSafe: false },
  { id: "king-promise", name: "King Promise", aliases: ["King Promise"], category: "music", generations: ["z"], kidSafe: false },
  { id: "kidi", name: "KiDi", aliases: ["KiDi", "Kidi"], category: "music", generations: ["z", "millennial"], kidSafe: false },
  { id: "gyakie", name: "Gyakie", aliases: ["Gyakie"], category: "music", generations: ["z"], kidSafe: false },
  { id: "amaarae", name: "Amaarae", aliases: ["Amaarae"], category: "music", generations: ["z"], kidSafe: false },
  { id: "wendy-shay", name: "Wendy Shay", aliases: ["Wendy Shay"], category: "music", generations: ["z"], kidSafe: false },
  { id: "kofi-kinaata", name: "Kofi Kinaata", aliases: ["Kofi Kinaata", "Kinaata"], category: "music", generations: ["millennial", "z"], kidSafe: false },
  { id: "efya", name: "Efya", aliases: ["Efya"], category: "music", generations: ["millennial"], kidSafe: false },
  { id: "daddy-lumba", name: "Daddy Lumba", aliases: ["Daddy Lumba", "Lumba"], category: "music", generations: ["x", "boomer"], kidSafe: false },
  { id: "kojo-antwi", name: "Kojo Antwi", aliases: ["Kojo Antwi"], category: "music", generations: ["x", "boomer"], kidSafe: false },
  { id: "amakye-dede", name: "Amakye Dede", aliases: ["Amakye Dede"], category: "music", generations: ["x", "boomer"], kidSafe: false },
  { id: "john-mahama", name: "President John Mahama", aliases: ["John Mahama", "President Mahama", "Mahama"], category: "politics", generations: ["millennial", "x", "boomer"], kidSafe: false },
  { id: "nana-akufo-addo", name: "Nana Akufo-Addo", aliases: ["Akufo-Addo", "Akufo Addo", "Nana Akufo-Addo"], category: "politics", generations: ["x", "boomer"], kidSafe: false },
  { id: "mahamudu-bawumia", name: "Mahamudu Bawumia", aliases: ["Bawumia", "Mahamudu Bawumia"], category: "politics", generations: ["x", "boomer", "millennial"], kidSafe: false },
  { id: "jane-naana", name: "Jane Naana Opoku-Agyemang", aliases: ["Jane Naana", "Naana Jane", "Opoku-Agyemang"], category: "politics", generations: ["x", "boomer"], kidSafe: false },
  { id: "mensa-otabil", name: "Mensa Otabil", aliases: ["Mensa Otabil", "Pastor Otabil"], category: "faith", generations: ["x", "boomer"], kidSafe: false },
  { id: "duncan-williams", name: "Duncan-Williams", aliases: ["Duncan-Williams", "Duncan Williams"], category: "faith", generations: ["x", "boomer"], kidSafe: false },
  { id: "kwame-despite", name: "Kwame Despite", aliases: ["Kwame Despite", "Despite"], category: "business", generations: ["x", "boomer", "millennial"], kidSafe: false },
  { id: "ernest-addison", name: "Ernest Addison", aliases: ["Ernest Addison"], category: "business", generations: ["x", "boomer"], kidSafe: false },
  { id: "sam-jonah", name: "Sam Jonah", aliases: ["Sam Jonah"], category: "business", generations: ["boomer", "x"], kidSafe: false },
  { id: "mohammed-kudus", name: "Mohammed Kudus", aliases: ["Mohammed Kudus", "Kudus"], category: "sports", generations: ["alpha", "z", "millennial"], kidSafe: true },
  { id: "jordan-ayew", name: "Jordan Ayew", aliases: ["Jordan Ayew"], category: "sports", generations: ["alpha", "z", "millennial"], kidSafe: true },
  { id: "antoine-semenyo", name: "Antoine Semenyo", aliases: ["Antoine Semenyo", "Semenyo"], category: "sports", generations: ["alpha", "z"], kidSafe: true },
  { id: "thomas-partey", name: "Thomas Partey", aliases: ["Thomas Partey", "Partey"], category: "sports", generations: ["alpha", "z", "millennial"], kidSafe: true },
  { id: "asamoah-gyan", name: "Asamoah Gyan", aliases: ["Asamoah Gyan"], category: "sports", generations: ["alpha", "millennial", "x"], kidSafe: true },
  { id: "michael-essien", name: "Michael Essien", aliases: ["Michael Essien", "Essien"], category: "sports", generations: ["millennial", "x"], kidSafe: true },
  { id: "uncle-ato", name: "Uncle Ato", aliases: ["Uncle Ato"], category: "kids", generations: ["alpha"], kidSafe: true },
  { id: "wode-maya", name: "Wode Maya", aliases: ["Wode Maya"], category: "screen", generations: ["z", "millennial"], kidSafe: false },
  { id: "joselyn-dumas", name: "Joselyn Dumas", aliases: ["Joselyn Dumas"], category: "screen", generations: ["millennial"], kidSafe: false },
  { id: "john-dumelo", name: "John Dumelo", aliases: ["John Dumelo", "Dumelo"], category: "screen", generations: ["millennial"], kidSafe: false },
  { id: "delay", name: "Delay", aliases: ["Delay", "Deloris Frimpong"], category: "screen", generations: ["z", "millennial"], kidSafe: false },
];

const PEOPLE_BY_ID = new Map(PEOPLE.map((person) => [person.id, person]));

export function personById(id: string) {
  return PEOPLE_BY_ID.get(id) ?? null;
}

export function suggestedPeople(generation: GenerationId) {
  return PEOPLE.filter((person) => person.generations.includes(generation) && (generation !== "alpha" || person.kidSafe));
}

export function searchablePeople(generation: GenerationId | null) {
  if (generation === "alpha") return PEOPLE.filter((person) => person.kidSafe);
  return PEOPLE;
}

export function sanitizeFollows(input: unknown, generation?: GenerationId | null) {
  if (!Array.isArray(input)) return [];
  const allowed = new Set(searchablePeople(generation ?? null).map((person) => person.id));
  const ids: string[] = [];
  for (const value of input) {
    if (typeof value !== "string" || !allowed.has(value) || ids.includes(value)) continue;
    ids.push(value);
  }
  return ids;
}

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function mentionsPerson(title: string, excerpt: string, person: Person) {
  const haystack = `${title} ${excerpt}`;
  return [person.name, ...person.aliases].some((alias) => {
    const needle = alias.trim();
    if (needle.length < 3) return false;
    return new RegExp(`\\b${escapeRegExp(needle)}\\b`, "i").test(haystack);
  });
}

export function peopleInStory(title: string, excerpt: string, generation?: GenerationId | null) {
  return searchablePeople(generation ?? null).filter((person) => mentionsPerson(title, excerpt, person));
}

export function followedInStory(title: string, excerpt: string, follows: string[], generation?: GenerationId | null) {
  const wanted = new Set(follows);
  return peopleInStory(title, excerpt, generation).filter((person) => wanted.has(person.id));
}

export function initialsOf(name: string) {
  const parts = name.split(/\s+/).filter(Boolean);
  return ((parts[0]?.[0] ?? "") + (parts[1]?.[0] ?? "")).toUpperCase() || "•";
}
