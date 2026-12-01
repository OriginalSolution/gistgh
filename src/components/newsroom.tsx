"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";

import { AdSlot } from "@/components/ad-slot";
import { StoryCard } from "@/components/story-card";
import { TabBar } from "@/components/tab-bar";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { countryMeta } from "@/lib/countries";
import { fullWeights } from "@/lib/generations";
import { followedInStory } from "@/lib/people";
import { breakingStories, personalize, timeAgo } from "@/lib/personalize";
import { SITE } from "@/lib/config";
import { TOPICS } from "@/lib/topics";
import type { NewsBundle, TopicId, ViewerProfile } from "@/lib/types";

export function Newsroom({
  bundle,
  profile,
  now: initialNow,
}: {
  bundle: NewsBundle;
  profile: ViewerProfile;
  now: string;
}) {
  const [items, setItems] = useState(bundle.items);
  const [statuses, setStatuses] = useState(bundle.statuses);
  const [fetchedAt, setFetchedAt] = useState(bundle.fetchedAt);
  const [now, setNow] = useState(initialNow);
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState<TopicId | "all">("all");
  const [source, setSource] = useState("all");
  const [feedTab, setFeedTab] = useState<"latest" | "following">("latest");
  const [follows, setFollows] = useState(profile.follows);
  const [refreshing, setRefreshing] = useState(false);
  const router = useRouter();
  const [error, setError] = useState("");
  const country = countryMeta(profile.country);

  const refresh = useCallback(async () => {
    setRefreshing(true);
    setError("");
    try {
      const response = await fetch("/api/news?refresh=1");
      if (!response.ok) throw new Error("Refresh failed");
      const next = (await response.json()) as NewsBundle;
      setItems(next.items);
      setStatuses(next.statuses);
      setFetchedAt(next.fetchedAt);
      setNow(new Date().toISOString());
    } catch {
      setError("The refresh didn't reach the newsrooms. The last edition is still on the page.");
    } finally {
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      void refresh();
    }, SITE.refreshMs);
    return () => window.clearInterval(timer);
  }, [refresh]);

  useEffect(() => {
    const root = document.documentElement;
    const splash = root.dataset.splash;
    if (splash === "full" || splash === "calm" || splash === "short") return;
    root.dataset.enter = "1";
    const timer = window.setTimeout(() => {
      if (root.dataset.enter === "1") delete root.dataset.enter;
    }, 1200);
    return () => window.clearTimeout(timer);
  }, []);

  const weights = profile.generation ? fullWeights(profile.generation, profile.topics) : null;
  const viewer = useMemo(() => ({ ...profile, follows }), [profile, follows]);
  const ranked = useMemo(() => personalize(items, viewer, now), [items, viewer, now]);
  const breaking = breakingStories(ranked, now);
  const sources = useMemo(() => {
    const map = new Map<string, string>();
    items.filter((item) => item.country === profile.country).forEach((item) => map.set(item.sourceId, item.sourceName));
    return [...map.entries()];
  }, [items, profile.country]);
  const filtered = ranked.filter((item) => {
    if (feedTab === "following" && followedInStory(item.title, item.excerpt, follows, profile.generation).length === 0) return false;
    if (topic !== "all" && item.topic !== topic && !item.topics.includes(topic)) return false;
    if (source !== "all" && item.sourceId !== source) return false;
    const needle = query.trim().toLowerCase();
    if (!needle) return true;
    return `${item.title} ${item.excerpt} ${item.sourceName}`.toLowerCase().includes(needle);
  });
  const featured = filtered.find((item) => item.image) ?? filtered[0];
  const rest = filtered.filter((item) => item.id !== featured?.id).slice(0, 24);
  const chips = TOPICS.filter((entry) => !weights || (weights[entry.id] ?? 0) > 0);
  const okCount = statuses.filter((status) => status.ok).length;

  if (!country.enabled) {
    return (
      <div className="wrap" id="feed">
        <section className="coming-soon">
          <p className="kicker">{country.name}</p>
          <h2>{country.name} is next</h2>
          <p>
            GistGH launches in Ghana. {country.name} is already in the country switch, so its newsrooms can
            be added in <code>src/lib/feeds.ts</code> without a rewrite. {country.note}
          </p>
          <Button
            type="button"
            onClick={() => {
              void fetch("/api/prefs", {
                method: "PATCH",
                headers: { "content-type": "application/json" },
                body: JSON.stringify({ country: "gh" }),
              }).then(() => {
                router.push("/");
                router.refresh();
              });
            }}
          >
            Back to Ghana
          </Button>
        </section>
      </div>
    );
  }

  return (
    <div className="wrap" id="feed" tabIndex={-1}>
      <div className="status-line">
        <span>
          Updated {timeAgo(fetchedAt, now)} · refreshes about every {SITE.refreshLabel}
        </span>
        <span>
          {okCount} of {statuses.length} newsrooms answered
        </span>
        <Button type="button" variant="outline" size="sm" onClick={() => void refresh()} disabled={refreshing}>
          {refreshing ? "Refreshing…" : "Refresh"}
        </Button>
        <Dialog>
          <DialogTrigger asChild>
            <Button type="button" variant="ghost" size="sm">
              Sources
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogTitle>Newsrooms this round</DialogTitle>
            <DialogDescription>
              Headlines come from each publisher&apos;s RSS feed. We keep the title, a short excerpt, and the link.
            </DialogDescription>
            <ul>
              {statuses.map((status) => (
                <li key={status.id}>
                  <strong>{status.name}</strong> — {status.ok ? `${status.count} headlines` : status.error}
                </li>
              ))}
            </ul>
          </DialogContent>
        </Dialog>
      </div>
      {error ? <p className="error-banner">{error}</p> : null}
      {breaking.length > 0 ? (
        <section className="breaking" aria-label="Breaking">
          <span className="breaking-tag">Breaking</span>
          <div className="breaking-scroller">
            <div className="breaking-track">
              {[0, 1].map((copy) => (
                <div className="breaking-set" key={copy} aria-hidden={copy === 1 ? true : undefined}>
                  {breaking.map((story) => (
                    <a key={`${copy}-${story.id}`} href={story.url} target="_blank" rel="noopener noreferrer" tabIndex={copy === 1 ? -1 : undefined}>
                      {story.title}
                    </a>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}
      <form
        id="filters"
        className="filters"
        onSubmit={(event) => event.preventDefault()}
        role="search"
      >
        <label className="field">
          Search
          <input
            className="search-field"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Try cedi, Black Stars, Accra…"
          />
        </label>
        <label className="field">
          Newsroom
          <select className="select" value={source} onChange={(event) => setSource(event.target.value)}>
            <option value="all">All newsrooms</option>
            {sources.map(([id, name]) => (
              <option key={id} value={id}>
                {name}
              </option>
            ))}
          </select>
        </label>
        {!profile.authenticated ? (
          <p className="save-banner">
            This front page is on this phone for now. <Link href="/signup">Sign up to save it</Link>
          </p>
        ) : null}
        <div className="chips" role="toolbar" aria-label="Topics">
          <button type="button" className="chip" aria-pressed={feedTab === "following"} onClick={() => setFeedTab(feedTab === "following" ? "latest" : "following")}>
            Following
          </button>
          <button type="button" className="chip" aria-pressed={topic === "all" && feedTab === "latest"} onClick={() => { setTopic("all"); setFeedTab("latest"); }}>
            <span className="label-default">All</span>
            <span className="label-alpha">All</span>
            <span className="label-z">Trending</span>
          </button>
          {chips.map((entry) => (
            <button
              key={entry.id}
              type="button"
              className={`chip topic-${entry.id}`}
              aria-pressed={topic === entry.id}
              onClick={() => setTopic(entry.id)}
            >
              <span className="label-default">{entry.label}</span>
              <span className="label-alpha">
                {entry.id === "sports"
                  ? "Sports"
                  : entry.id === "education"
                    ? "Fun facts"
                    : entry.id === "tech"
                      ? "Science"
                      : entry.id === "entertainment"
                        ? "Fun"
                        : entry.label}
              </span>
              <span className="label-z">
                {entry.id === "gossip"
                  ? "Gist"
                  : entry.id === "entertainment"
                    ? "Music"
                    : entry.id === "national"
                      ? "Accra"
                      : entry.id === "lifestyle"
                        ? "Viral"
                        : entry.short}
              </span>
            </button>
          ))}
        </div>
      </form>
      {filtered.length === 0 ? (
        <section className="empty">
          <h2>{feedTab === "following" ? "No one you follow is in the headlines" : "No headlines in this mix"}</h2>
          <p>
            {feedTab === "following"
              ? "Follow a person from a story, or pick people again in onboarding."
              : "Try another topic, clear the search, or turn a topic up in Settings."}
          </p>
        </section>
      ) : (
        <div className="paper">
          <div className="paper-main">
            <div className="card-list">
              {featured ? (
                <StoryCard story={featured} now={now} featured tone={0} generation={profile.generation} follows={follows} onFollows={setFollows} />
              ) : null}
              {rest.map((story, index) => (
                <StoryCard key={story.id} story={story} now={now} tone={(index + 1) % 4} generation={profile.generation} follows={follows} onFollows={setFollows} />
              ))}
              <AdSlot label="In the feed" />
            </div>
          </div>
          <aside className="paper-side">
            <AdSlot label="Sidebar" />
            <div className="side-note">
              <p className="kicker">How to read this</p>
              <p>
                Titles and excerpts are from the publishers&apos; feeds. The full article stays on their site. Built for{" "}
                {SITE.owner}, {SITE.company}.
              </p>
            </div>
          </aside>
        </div>
      )}
      <TabBar />
    </div>
  );
}
