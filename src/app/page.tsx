import { connection } from "next/server";
import { redirect } from "next/navigation";
import { Suspense } from "react";

import { Chrome } from "@/components/chrome";
import { FeedFallback } from "@/components/feed-fallback";
import { Newsroom } from "@/components/newsroom";
import { SiteFooter } from "@/components/site-footer";
import { loadNews } from "@/lib/aggregate";
import { siteUrl } from "@/lib/config";
import { personalize } from "@/lib/personalize";
import { getViewer, overridesFromQuery } from "@/lib/viewer";

export const instant = false;

export default function Page({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <Suspense fallback={<FeedFallback />}>
      <FrontPage searchParams={searchParams} />
    </Suspense>
  );
}

async function FrontPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await connection();
  const query = await searchParams;
  const preview = typeof query.as === "string" || (Array.isArray(query.as) && query.as.length > 0);
  if (!preview) {
    const profile = await getViewer();
    if (!profile.authenticated && !profile.onboarded) redirect("/welcome");
  }
  return (
    <>
      <Chrome searchParams={searchParams} heading showGeneration />
      <main>
        <HomeFeed searchParams={searchParams} />
      </main>
      <SiteFooter />
    </>
  );
}

async function HomeFeed({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await connection();
  const profile = await getViewer(overridesFromQuery(await searchParams));
  const now = new Date().toISOString();
  const bundle = await loadNews(false);
  const ranked = personalize(bundle.items, profile, now).slice(0, 12);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Breaking News Ghana",
    url: siteUrl(),
    description: "Live Ghana headlines, personalised by generation.",
    inLanguage: "en-GH",
    publisher: {
      "@type": "Organization",
      name: "Medit USA LTD",
      founder: { "@type": "Person", name: "Joseph Osei" },
    },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: ranked.map((story, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: story.title,
        url: story.url,
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Newsroom bundle={bundle} profile={profile} now={now} />
    </>
  );
}
