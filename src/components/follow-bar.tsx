"use client";

import { useState } from "react";

import { peopleInStory } from "@/lib/people";
import type { GenerationId } from "@/lib/types";

export function FollowBar({
  title,
  excerpt,
  generation,
  follows,
  onChange,
}: {
  title: string;
  excerpt: string;
  generation: GenerationId | null;
  follows: string[];
  onChange?: (follows: string[]) => void;
}) {
  const [pending, setPending] = useState<string | null>(null);
  const mentioned = peopleInStory(title, excerpt, generation);
  if (mentioned.length === 0) return null;
  const because = mentioned.find((person) => follows.includes(person.id));

  async function toggle(personId: string) {
    const following = !follows.includes(personId);
    const next = following ? [...follows, personId] : follows.filter((id) => id !== personId);
    setPending(personId);
    onChange?.(next);
    await fetch("/api/follows", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ personId, following }),
    });
    setPending(null);
  }

  return (
    <div className="follow-bar">
      {because ? <p className="because">Because you follow {because.name}</p> : null}
      <div className="follow-actions">
        {mentioned.slice(0, 3).map((person) => {
          const on = follows.includes(person.id);
          return (
            <button key={person.id} type="button" aria-pressed={on} disabled={pending === person.id} onClick={() => void toggle(person.id)}>
              {on ? `Following ${person.name}` : `Follow ${person.name}`}
            </button>
          );
        })}
      </div>
    </div>
  );
}
