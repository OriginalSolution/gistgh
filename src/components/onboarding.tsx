"use client";

import { useMemo, useState, type CSSProperties } from "react";
import { useRouter } from "next/navigation";

import { GENERATIONS } from "@/lib/generations";
import { INTERESTS, defaultInterests, weightsFromInterests } from "@/lib/interests";
import { searchablePeople, suggestedPeople } from "@/lib/people";
import { portraitSrc } from "@/lib/people-photos";
import { GistMark } from "@/components/gist-mark";
import Image from "next/image";
import { Baby, Laptop, Newspaper, Sparkles, BookOpen } from "lucide-react";
import { THEMES } from "@/lib/themes";
import type { GenerationId, Mode } from "@/lib/types";

const DARK_BUBBLES = ["#3ddc6a", "#7a3cff", "#ff4d9a", "#e23b3b", "#3b6cff", "#f0b429", "#2ec5c0", "#ff8a4c"];
const LIGHT_BUBBLES = ["#f4b8cb", "#b9c7f8", "#d2c0f6", "#f6d59a", "#f3c29a", "#f7e7a1", "#b7ebe3", "#f7c3b0"];

export function Onboarding({ initialMode = "light", initialStep = 0 }: { initialMode?: Mode; initialStep?: number }) {
  const router = useRouter();
  const [step, setStep] = useState(initialStep);
  const [generation, setGeneration] = useState<GenerationId>("z");
  const [mode, setMode] = useState<Mode>(initialMode);
  const [follows, setFollows] = useState<string[]>([]);
  const [query, setQuery] = useState("");
  const [interests, setInterests] = useState<string[]>(defaultInterests("z"));
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [direction, setDirection] = useState<1 | -1>(1);
  const [toast, setToast] = useState("");
  const [rippleId, setRippleId] = useState("");

  function chooseGeneration(next: GenerationId) {
    setGeneration(next);
    setFollows([]);
    setInterests(defaultInterests(next));
  }

  const suggested = useMemo(() => suggestedPeople(generation), [generation]);
  const results = useMemo(() => {
    const pool = searchablePeople(generation);
    const needle = query.trim().toLowerCase();
    if (!needle) return suggested;
    return pool.filter((person) => `${person.name} ${person.aliases.join(" ")} ${person.category}`.toLowerCase().includes(needle));
  }, [generation, query, suggested]);

  function togglePerson(id: string, name: string) {
    const adding = !follows.includes(id);
    setFollows((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));
    if (!adding) return;
    setRippleId(id);
    setToast(`Following ${name}`);
    window.setTimeout(() => setToast(""), 1600);
    window.setTimeout(() => setRippleId((currentId) => (currentId === id ? "" : currentId)), 600);
  }

  function go(next: number) {
    setDirection(next > step ? 1 : -1);
    setStep(next);
  }

  function toggleInterest(id: string) {
    setInterests((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));
  }

  async function skip() {
    setPending(true);
    const response = await fetch("/api/prefs", {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ onboarded: true }),
    });
    if (!response.ok) {
      setPending(false);
      setError("Could not skip just now.");
      return;
    }
    router.push("/");
    router.refresh();
  }

  async function finish(next: "feed" | "signup") {
    setPending(true);
    setError("");
    const response = await fetch("/api/prefs", {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        generation,
        mode,
        topics: weightsFromInterests(generation, interests),
        follows,
        onboarded: true,
      }),
    });
    if (!response.ok) {
      setPending(false);
      setError("Could not save those choices. Try again.");
      return;
    }
    router.push(next === "signup" ? "/signup" : "/");
    router.refresh();
  }

  const peopleReady = follows.length >= 3;
  const canContinue = step !== 2 || peopleReady;
  const generationLabel = GENERATIONS.find((item) => item.id === generation)?.label;
  const palette = mode === "dark" ? DARK_BUBBLES : LIGHT_BUBBLES;

  return (
    <main className={`welcome welcome-${mode}${step === 4 ? " is-ready" : ""}${direction < 0 ? " is-back" : ""}`}>
      <header className="welcome-top">
        <p className="welcome-brand">
          <GistMark size={40} />
          <span className="welcome-word">
            Gist<span>GH</span>
          </span>
        </p>
        <p className="welcome-count">
          {step + 1} of 5
        </p>
      </header>

      {step === 0 ? (
        <section key={step} className="step-pane">
          <h1>Choose your generation</h1>
          <div className="gen-list">
            {GENERATIONS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`gen-btn gen-${item.id}`}
                aria-pressed={generation === item.id}
                onClick={() => chooseGeneration(item.id)}
              >
                <span className={`gen-icon gen-icon-${item.id}`}>
                  <GenIcon id={item.id} />
                </span>
                <span>
                  <strong>{item.label}</strong>
                  <em>Born {item.years}</em>
                </span>
                {generation === item.id ? <Check /> : null}
              </button>
            ))}
          </div>
        </section>
      ) : null}

      {step === 1 ? (
        <section key={step} className="step-pane">
          <h1>Choose your theme</h1>
          <p className="welcome-lead">{generationLabel}</p>
          <div className="theme-pair">
            {(["light", "dark"] as const).map((item) => {
              const tokens = THEMES[generation][item];
              return (
                <button key={item} type="button" className="theme-phone" aria-pressed={mode === item} onClick={() => setMode(item)}>
                  <span className="theme-screen" data-card={THEMES[generation].card} style={tokens as CSSProperties}>
                    <span className="theme-mini-bar">Breaking</span>
                    <span className="theme-mini-card">
                      <span className="theme-mini-photo" />
                      <strong>GistGH</strong>
                      <em>The front page</em>
                    </span>
                    <span className="theme-mini-card slim">
                      <span className="theme-mini-photo alt" />
                      <strong>Accra today</strong>
                    </span>
                  </span>
                  <span className="theme-name">{item === "light" ? "Light" : "Dark"}</span>
                  {mode === item ? <Check /> : null}
                </button>
              );
            })}
          </div>
        </section>
      ) : null}

      {step === 2 ? (
        <section key={step} className="step-pane">
          <h1>Follow people you like</h1>
          <p className="welcome-lead">Choose 3 or more</p>
          <label className="people-search">
            <span className="sr-only">Search people</span>
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search people" />
          </label>
          <div className="bubbles">
            {results.map((person, index) => {
              const on = follows.includes(person.id);
              const photo = portraitSrc(person.id, person.imageUrl);
              return (
                <button key={person.id} type="button" className="bubble" aria-pressed={on} onClick={() => togglePerson(person.id, person.name)}>
                  <span className="bubble-face" style={photo ? undefined : { background: palette[index % palette.length] }}>
                    {photo ? (
                      <Image src={photo} alt="" fill sizes="160px" className="bubble-photo" />
                    ) : (
                      <span className="bubble-initials">{faceInitials(person.name)}</span>
                    )}
                    {rippleId === person.id ? <span className="ripple" /> : null}
                    {on ? <Check /> : null}
                  </span>
                  <span>{person.name}</span>
                </button>
              );
            })}
          </div>
          {results.length === 0 ? <p className="welcome-lead">No one matches that search.</p> : null}
          <p className="welcome-lead">
            <a href="/credits">Photo credits</a>
          </p>
        </section>
      ) : null}

      {step === 3 ? (
        <section key={step} className="step-pane">
          <h1>What are you into?</h1>
          <p className="welcome-lead">Pick your interests</p>
          <div className="interest-cloud">
            {INTERESTS.filter((interest) => generation !== "alpha" || interest.id !== "gossip").map((interest) => (
              <button
                key={interest.id}
                type="button"
                className={`interest interest-${interest.id}`}
                aria-pressed={interests.includes(interest.id)}
                onClick={() => toggleInterest(interest.id)}
              >
                {interests.includes(interest.id) ? <Check /> : null}
                {interest.label}
              </button>
            ))}
          </div>
        </section>
      ) : null}

      {step === 4 ? (
        <section key={step} className="step-pane">
          <h1>Your feed is ready</h1>
          <p className="welcome-lead">News about people you follow</p>
          <div className="ready-cards">
            {(follows.length ? follows : ["shatta-wale", "mohammed-kudus", "sarkodie"]).slice(0, 3).map((id) => {
              const person = searchablePeople(generation).find((item) => item.id === id);
              const name = person?.name ?? "Ghana";
              return (
                <article key={id} className="ready-card">
                  <span className="ready-swatch" />
                  <strong>{name}</strong>
                  <span>In the Ghana headlines</span>
                </article>
              );
            })}
          </div>
          {error ? <p className="error-banner">{error}</p> : null}
        </section>
      ) : null}

      <div className="welcome-footer">
        {step > 0 && step < 4 ? (
          <button type="button" className="welcome-back" onClick={() => go(step - 1)}>
            Back
          </button>
        ) : null}
        {step === 0 ? (
          <button type="button" className="welcome-back" onClick={() => void skip()} disabled={pending}>
            Skip for now
          </button>
        ) : null}
        {step < 4 ? (
          <button type="button" className="welcome-continue" disabled={!canContinue} onClick={() => go(step + 1)}>
            Continue
          </button>
        ) : (
          <>
            <button type="button" className="welcome-continue" disabled={pending} onClick={() => void finish("feed")}>
              {pending ? "Saving…" : "Get started"}
            </button>
            <button type="button" className="welcome-back" disabled={pending} onClick={() => void finish("signup")}>
              Sign up to save
            </button>
          </>
        )}
      </div>
      {toast ? <p className="follow-toast">{toast}</p> : null}
    </main>
  );
}

function Check() {
  return (
    <svg className="check" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M7 12.5 10.2 16 17 8.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function GenIcon({ id }: { id: GenerationId }) {
  const props = { size: 22, strokeWidth: 2.25 };
  if (id === "boomer") return <Newspaper {...props} />;
  if (id === "x") return <BookOpen {...props} />;
  if (id === "millennial") return <Laptop {...props} />;
  if (id === "alpha") return <Baby {...props} />;
  return <Sparkles {...props} />;
}

function faceInitials(name: string) {
  const parts = name.split(/\s+/).filter(Boolean);
  return ((parts[0]?.[0] ?? "") + (parts[1]?.[0] ?? "")).toUpperCase() || "GH";
}
