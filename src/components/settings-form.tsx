"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { GENERATIONS, WEIGHT_LABELS, fullWeights } from "@/lib/generations";
import { TOPICS } from "@/lib/topics";
import { TOPIC_IDS, type GenerationId, type TopicId, type ViewerProfile } from "@/lib/types";

export function SettingsForm({
  profile,
  birthYear,
}: {
  profile: ViewerProfile;
  birthYear: number | null;
}) {
  const starting = profile.generation ?? "millennial";
  const [name, setName] = useState(profile.name ?? "");
  const [year, setYear] = useState(birthYear ? String(birthYear) : "");
  const [generation, setGeneration] = useState<GenerationId>(starting);
  const [topics, setTopics] = useState<Record<TopicId, number>>(() => fullWeights(starting, profile.topics));
  const router = useRouter();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  function chooseGeneration(next: GenerationId) {
    setGeneration(next);
    setTopics(fullWeights(next));
  }

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setPending(true);
    setError("");
    const response = await fetch("/api/prefs", {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        name: profile.authenticated ? name : undefined,
        generation,
        birthYear: year ? Number(year) : null,
        topics,
      }),
    });
    const body = (await response.json().catch(() => null)) as { error?: string } | null;
    if (!response.ok) {
      setPending(false);
      setError(body?.error || "Could not save.");
      return;
    }
    router.push("/");
    router.refresh();
  }

  return (
    <form className="form-card form-grid" onSubmit={onSubmit}>
      <h1>Your front page</h1>
      <p>
        {profile.authenticated
          ? "This is saved to your account."
          : "You're browsing as a guest. Join if you want this kept on your phone."}
      </p>
      {generation === "alpha" ? (
        <p>Gen Alpha stays kid-safe. Gossip and adult stories stay hidden even if you turn that topic up.</p>
      ) : null}
      {error ? <p className="error-banner">{error}</p> : null}
      {profile.authenticated ? (
        <div className="field">
          <Label htmlFor="settings-name">Name</Label>
          <Input id="settings-name" value={name} onChange={(event) => setName(event.target.value)} required />
        </div>
      ) : null}
      <div className="field">
        <Label htmlFor="settings-year">Birth year</Label>
        <Input id="settings-year" inputMode="numeric" value={year} onChange={(event) => setYear(event.target.value)} />
      </div>
      <fieldset className="field">
        <legend>Generation</legend>
        <div className="choice-grid">
          {GENERATIONS.map((item) => (
            <button
              key={item.id}
              type="button"
              className="gen-choice"
              aria-pressed={generation === item.id}
              onClick={() => chooseGeneration(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </fieldset>
      <div className="topic-list">
        {TOPICS.map((topic) => (
          <label key={topic.id} className="field">
            {topic.label}
            <select
              className="select"
              value={topics[topic.id]}
              disabled={generation === "alpha" && topic.id === "gossip"}
              onChange={(event) =>
                setTopics((current) => ({ ...current, [topic.id]: Number(event.target.value) }))
              }
            >
              {WEIGHT_LABELS.map((label, weight) => (
                <option key={label} value={weight}>
                  {label}
                </option>
              ))}
            </select>
          </label>
        ))}
      </div>
      <Button type="submit" disabled={pending}>
        {pending ? "Saving…" : "Save and see the front page"}
      </Button>
      <Button type="button" variant="outline" onClick={() => chooseGeneration(generation)}>
        Reset topics for this generation
      </Button>
      <p className="meta">Topics on this page: {TOPIC_IDS.length}.</p>
    </form>
  );
}
