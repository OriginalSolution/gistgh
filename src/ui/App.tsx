import { useEffect, useMemo, useState } from "react";
import { Baby, Bookmark, BookOpen, Briefcase, Flame, House, Landmark, Laptop, Newspaper, Search, Sparkles, Trophy, UserRound, Users } from "lucide-react";

import { GistMark } from "@/components/gist-mark";
import { GENERATIONS } from "@/lib/generations";
import { INTERESTS, defaultInterests } from "@/lib/interests";
import { portraitSrc } from "@/lib/people-photos";
import { searchablePeople, suggestedPeople } from "@/lib/people";
import type { GenerationId, Mode } from "@/lib/types";

const CARDS: Record<string, string> = {
  alpha: "playful",
  z: "social",
  millennial: "modern",
  x: "magazine",
  boomer: "newspaper",
  house: "house",
};

const FALLBACK = [
  { id: "f1", title: "Black Stars coach names a new squad", source: "GistGH", topic: "sports", image: "/fallback/sports.jpg", publishedAt: new Date().toISOString() },
  { id: "f2", title: "Cedi steadies as traders watch the Bank of Ghana", source: "GistGH", topic: "business", image: "/fallback/business.jpg", publishedAt: new Date().toISOString() },
  { id: "f3", title: "Accra markets fill up ahead of the weekend", source: "GistGH", topic: "national", image: "/fallback/city.jpg", publishedAt: new Date().toISOString() },
];

type Story = (typeof FALLBACK)[number] & { url?: string; image?: string };

function params() {
  return new URLSearchParams(window.location.search);
}

function applyChrome(generation: string, mode: Mode) {
  const root = document.documentElement;
  root.dataset.generation = generation;
  root.dataset.mode = mode;
  root.dataset.card = CARDS[generation] || "house";
  root.style.colorScheme = mode;
  const dark = mode === "dark";
  root.style.setProperty("--bg", dark ? "#07080c" : generation === "boomer" ? "#f3eee4" : "#f4f6fb");
  root.style.setProperty("--surface", dark ? "#12151c" : "#ffffff");
  root.style.setProperty("--text", dark ? "#f4f6fb" : "#12141a");
  root.style.setProperty("--muted", dark ? "#949bab" : "#5c6570");
  root.style.setProperty("--border", dark ? "rgba(255,255,255,.08)" : "rgba(18,20,26,.08)");
  root.style.setProperty("--breaking", "#e11d2e");
  root.style.setProperty("--accent", generation === "millennial" ? "#0e7c72" : generation === "z" ? "#ff2f92" : "#e11d2e");
  if (new URLSearchParams(window.location.search).get("shot") === "1") root.dataset.shot = "1";
}

export function App() {
  const query = params();
  const initialMode: Mode = query.get("mode") === "dark" ? "dark" : "light";
  const initialGen = (query.get("as") as GenerationId) || "z";
  const forceFeed = query.has("as");
  const [mode, setMode] = useState<Mode>(initialMode);
  const [generation, setGeneration] = useState<GenerationId>(initialGen);
  const [view, setView] = useState<"welcome" | "feed">(forceFeed || query.get("view") === "feed" ? "feed" : "welcome");
  const [splash, setSplash] = useState(query.get("splash") !== "0" && !forceFeed);
  const [stories, setStories] = useState<Story[]>(FALLBACK);

  useEffect(() => {
    applyChrome(view === "welcome" ? "house" : generation, mode);
  }, [generation, mode, view]);

  useEffect(() => {
    if (!splash || query.get("shot") === "1") return;
    const timer = window.setTimeout(() => setSplash(false), 2200);
    return () => window.clearTimeout(timer);
  }, [splash]);

  useEffect(() => {
    if (view !== "feed") return;
    fetch("/api/news")
      .then((response) => response.json())
      .then((body: { items?: Story[] }) => {
        if (body.items?.length) setStories(body.items);
      })
      .catch(() => setStories(FALLBACK));
  }, [view]);

  return (
    <>
      {splash ? <Splash onSkip={() => setSplash(false)} /> : null}
      {view === "welcome" ? (
        <Welcome
          mode={mode}
          setMode={setMode}
          initialStep={Number(query.get("step") || 0)}
          onDone={(next) => {
            setGeneration(next);
            setView("feed");
            applyChrome(next, mode);
          }}
        />
      ) : (
        <Feed generation={generation} mode={mode} stories={stories} />
      )}
    </>
  );
}

function Splash({ onSkip }: { onSkip: () => void }) {
  return (
    <div className="flash-splash" style={{ display: "flex" }}>
      <button type="button" className="flash-skip" onClick={onSkip}>
        Skip
      </button>
      <div className="flash-stage">
        <GistMark size={168} />
        <p className="flash-word" style={{ opacity: 1 }}>
          <span style={{ opacity: 1 }}>Gist</span>
          <span className="gh" style={{ opacity: 1 }}>GH</span>
        </p>
        <p className="flash-tag" style={{ opacity: 1 }}>
          The gist starts here.
        </p>
      </div>
    </div>
  );
}

function Welcome({
  mode,
  setMode,
  initialStep,
  onDone,
}: {
  mode: Mode;
  setMode: (mode: Mode) => void;
  initialStep: number;
  onDone: (generation: GenerationId) => void;
}) {
  const [step, setStep] = useState(Math.min(4, Math.max(0, initialStep)));
  const [generation, setGeneration] = useState<GenerationId>("z");
  const [follows, setFollows] = useState<string[]>([]);
  const people = useMemo(() => suggestedPeople(generation).slice(0, 9), [generation]);
  const interests = INTERESTS.filter((item) => generation !== "alpha" || item.id !== "gossip");
  const [picked, setPicked] = useState<string[]>(defaultInterests("z"));

  return (
    <main className={`welcome welcome-${mode}`}>
      <header className="welcome-top">
        <p className="welcome-brand">
          <GistMark size={40} />
          <span className="welcome-word">
            Gist<span>GH</span>
          </span>
        </p>
        <p className="welcome-count">{step + 1} of 5</p>
      </header>
      {step === 0 ? (
        <section className="step-pane">
          <h1>Choose your generation</h1>
          <div className="gen-list">
            {GENERATIONS.map((item) => (
              <button key={item.id} type="button" className={`gen-btn gen-${item.id}`} aria-pressed={generation === item.id} onClick={() => { setGeneration(item.id); setPicked(defaultInterests(item.id)); }}>
                <span className={`gen-icon gen-icon-${item.id}`}>{genIcon(item.id)}</span>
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
        <section className="step-pane">
          <h1>Choose your theme</h1>
          <p className="welcome-lead">{GENERATIONS.find((item) => item.id === generation)?.label}</p>
          <div className="theme-pair">
            {(["light", "dark"] as const).map((item) => (
              <button key={item} type="button" className="theme-phone" aria-pressed={mode === item} onClick={() => setMode(item)}>
                <span className="theme-screen" style={{ background: item === "dark" ? "#07080c" : "#fff", color: item === "dark" ? "#f4f6fb" : "#12141a" }}>
                  <span className="theme-mini-bar">Breaking</span>
                  <strong>GistGH</strong>
                </span>
                <span className="theme-name">{item}</span>
                {mode === item ? <Check /> : null}
              </button>
            ))}
          </div>
        </section>
      ) : null}
      {step === 2 ? (
        <section className="step-pane">
          <h1>Follow people you like</h1>
          <p className="welcome-lead">Choose 3 or more</p>
          <div className="bubbles">
            {people.map((person, index) => {
              const photo = portraitSrc(person.id);
              const on = follows.includes(person.id);
              return (
                <button key={person.id} type="button" className="bubble" aria-pressed={on} onClick={() => setFollows((current) => (current.includes(person.id) ? current.filter((id) => id !== person.id) : [...current, person.id]))}>
                  <span className="bubble-face" style={photo ? undefined : { background: ["#3ddc97", "#7a3cff", "#ff4d9a", "#f0c94a", "#60a5fa"][index % 5] }}>
                    {photo ? <img src={photo} alt="" className="bubble-photo" /> : <span className="bubble-initials">{initials(person.name)}</span>}
                    {on ? <Check /> : null}
                  </span>
                  <span>{person.name}</span>
                </button>
              );
            })}
          </div>
        </section>
      ) : null}
      {step === 3 ? (
        <section className="step-pane">
          <h1>What are you into?</h1>
          <div className="interest-cloud">
            {interests.map((interest) => (
              <button key={interest.id} type="button" className={`interest interest-${interest.id}`} aria-pressed={picked.includes(interest.id)} onClick={() => setPicked((current) => (current.includes(interest.id) ? current.filter((id) => id !== interest.id) : [...current, interest.id]))}>
                {picked.includes(interest.id) ? <Check /> : null}
                {interest.label}
              </button>
            ))}
          </div>
        </section>
      ) : null}
      {step === 4 ? (
        <section className="step-pane">
          <h1>Your feed is ready</h1>
          <p className="welcome-lead">News about people you follow</p>
          <div className="ready-cards">
            {(follows.length ? follows : ["stonebwoy", "jordan-ayew", "efya"]).slice(0, 3).map((id) => (
              <article key={id} className="ready-card">
                <span className="ready-swatch" />
                <strong>{searchablePeople(generation).find((person) => person.id === id)?.name || "Ghana"}</strong>
                <span>In the Ghana headlines</span>
              </article>
            ))}
          </div>
        </section>
      ) : null}
      <div className="welcome-footer">
        {step > 0 ? (
          <button type="button" className="welcome-back" onClick={() => setStep((value) => value - 1)}>
            Back
          </button>
        ) : (
          <button type="button" className="welcome-back" onClick={() => onDone(generation)}>
            Skip for now
          </button>
        )}
        {step < 4 ? (
          <button type="button" className="welcome-continue" disabled={step === 2 && follows.length < 3} onClick={() => setStep((value) => value + 1)}>
            Continue
          </button>
        ) : (
          <button type="button" className="welcome-continue" onClick={() => onDone(generation)}>
            Get started
          </button>
        )}
      </div>
    </main>
  );
}

function Feed({ generation, mode, stories }: { generation: GenerationId; mode: Mode; stories: Story[] }) {
  const [pulling, setPulling] = useState(false);
  return (
    <div id="feed">
      <header className="masthead">
        <div className="wrap masthead-top">
          <a className="brand" href="/">
            <GistMark size={36} />
            <p className="brand-lockup">
              <span className="gist-name">Gist</span>
              <span className="gist-gh">GH</span>
            </p>
          </a>
          <div className="masthead-actions">
            <button type="button" className="icon-btn" aria-label="Search">
              <Search size={20} />
            </button>
            <button type="button" className="icon-btn" aria-label="Profile">
              <UserRound size={20} />
            </button>
          </div>
        </div>
      </header>
      <div className={`pull-g${pulling ? " is-on" : ""}`}>
        <GistMark size={32} />
      </div>
      <section className="breaking" aria-label="Breaking">
        <span className="breaking-tag">Breaking</span>
        <div className="breaking-scroller">
          <a href={stories[0]?.url || "#"}>{stories[0]?.title}</a>
        </div>
      </section>
      <div className="chips">
        {[
          ["Following", Users],
          ["Trending", Flame],
          ["Politics", Landmark],
          ["Business", Briefcase],
          ["Sports", Trophy],
        ].map(([label, Icon]) => (
          <button key={label as string} type="button" className="chip" aria-pressed={label === "Trending"}>
            <span className={`chip-ring ring-${(label as string).toLowerCase()}`}>
              <Icon size={22} strokeWidth={2.25} />
            </span>
            {label as string}
          </button>
        ))}
      </div>
      <div className="card-list">
        {stories.slice(0, 6).map((story, index) => (
          <article key={story.id} className={`story-card tone-${index % 4}${index === 0 ? " featured" : ""}`}>
            <a className="media-link" href={story.url || "#"}>
              {story.image ? <img src={story.image} alt="" /> : <span className="media-brand">G</span>}
            </a>
            <div className="story-copy">
              <p className="kicker-row">
                <span className={`kicker topic-${story.topic}`}>{story.topic}</span>
                <time>{generation === "boomer" ? "Today" : "Just now"}</time>
              </p>
              <h2 className="story-title">
                <a href={story.url || "#"}>{story.title}</a>
              </h2>
              <p className="meta">{story.source}</p>
            </div>
          </article>
        ))}
      </div>
      <nav className="tabbar">
        <a href="/"><House size={20} />Home</a>
        <a href="/?view=feed"><Search size={20} />Search</a>
        <a href="/?view=feed"><Bookmark size={20} />Saved</a>
        <a href="/?view=welcome"><UserRound size={20} />Profile</a>
      </nav>
      <button type="button" className="sr-only" onClick={() => setPulling(true)}>
        {mode} pull
      </button>
    </div>
  );
}

function genIcon(id: GenerationId) {
  const props = { size: 22, strokeWidth: 2.25 };
  if (id === "boomer") return <Newspaper {...props} />;
  if (id === "x") return <BookOpen {...props} />;
  if (id === "millennial") return <Laptop {...props} />;
  if (id === "alpha") return <Baby {...props} />;
  return <Sparkles {...props} />;
}

function initials(name: string) {
  const parts = name.split(/\s+/);
  return ((parts[0]?.[0] || "") + (parts[1]?.[0] || "")).toUpperCase();
}

function Check() {
  return (
    <svg className="check" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M7 12.5 10.2 16 17 8.5" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}
