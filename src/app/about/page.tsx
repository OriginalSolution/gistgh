import { Suspense } from "react";

import { Chrome } from "@/components/chrome";
import { ChromeFallback } from "@/components/feed-fallback";
import { SiteFooter } from "@/components/site-footer";
import { SITE } from "@/lib/config";
import { COUNTRIES } from "@/lib/countries";
import { FEEDS } from "@/lib/feeds";
import { GENERATIONS } from "@/lib/generations";

export const instant = false;
export const metadata = { title: "About the desk" };

export default function AboutPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const live = FEEDS.filter((feed) => feed.enabled);
  const quiet = FEEDS.filter((feed) => !feed.enabled);
  return (
    <>
      <Suspense fallback={<ChromeFallback />}>
        <Chrome searchParams={searchParams} />
      </Suspense>
      <main className="wrap stack" style={{ padding: "24px 0 48px" }}>
        <article className="page-card stack">
          <p className="kicker">Medit USA LTD</p>
          <h1>About Breaking News Ghana</h1>
          <p>
            Built for {SITE.owner}, {SITE.company}, Ghana. The desk pulls public RSS feeds, keeps the headline, a short
            excerpt, the picture when the feed includes one, and a link to the original article. It does not scrape or
            republish full stories.
          </p>
          <p>Feeds refresh about every {SITE.refreshLabel}. Repeated headlines are folded together and the newest copy wins.</p>
        </article>
        <article className="page-card">
          <h2>Generations</h2>
          <ul>
            {GENERATIONS.map((generation) => (
              <li key={generation.id}>
                <strong>{generation.label}</strong> ({generation.years}). {generation.blurb}
              </li>
            ))}
          </ul>
          <p>Each generation has a light theme and a dark theme. Guests can preview one, then save it with an account.</p>
        </article>
        <article className="page-card">
          <h2>Countries</h2>
          <ul>
            {COUNTRIES.map((country) => (
              <li key={country.code}>
                <strong>{country.name}</strong> — {country.enabled ? "live" : "ready for feeds"}. {country.note}
              </li>
            ))}
          </ul>
        </article>
        <article className="page-card">
          <h2>Feeds answering on 1 December 2026</h2>
          <ul>
            {live.map((feed) => (
              <li key={feed.id}>
                <a href={feed.url}>{feed.section ? `${feed.name} · ${feed.section}` : feed.name}</a> — {feed.note}
              </li>
            ))}
          </ul>
          <h2>Feeds that did not answer</h2>
          <ul>
            {quiet.map((feed) => (
              <li key={feed.id}>
                <strong>{feed.name}</strong> — {feed.note}
              </li>
            ))}
          </ul>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
