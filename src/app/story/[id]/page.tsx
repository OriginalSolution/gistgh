import { connection } from "next/server";
import Link from "next/link";
import { Suspense } from "react";

import { Chrome } from "@/components/chrome";
import { ChromeFallback, FeedFallback } from "@/components/feed-fallback";
import { FollowBar } from "@/components/follow-bar";
import { ShareButtons } from "@/components/share-buttons";
import { SiteFooter } from "@/components/site-footer";
import { Button } from "@/components/ui/button";
import { findStory, loadNews } from "@/lib/aggregate";
import { timeAgo } from "@/lib/personalize";
import { topicLabel } from "@/lib/topics";
import { getViewer } from "@/lib/viewer";

export const instant = false;
export const metadata = { title: "Headline", robots: { index: false, follow: false } };

export default function Page({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <>
      <Suspense fallback={<ChromeFallback />}>
        <Chrome searchParams={searchParams} />
      </Suspense>
      <main className="wrap" style={{ padding: "20px 0 40px" }}>
        <Suspense fallback={<FeedFallback />}>
          <StoryView params={params} />
        </Suspense>
      </main>
      <SiteFooter />
    </>
  );
}

async function StoryView({ params }: { params: Promise<{ id: string }> }) {
  await connection();
  const { id } = await params;
  const now = new Date().toISOString();
  const profile = await getViewer();
  const story = findStory(await loadNews(false), id);
  if (!story) {
    return (
      <section className="empty">
        <h1>This headline has left the live feed</h1>
        <p>The desk keeps the newest stories from each newsroom. This one has rolled off.</p>
        <Link href="/">Back to the front page</Link>
      </section>
    );
  }
  return (
    <article className="page-card stack">
      <p className="kicker-row">
        <Link href="/">Front page</Link>
        <span className={`kicker topic-${story.topic}`}>{topicLabel(story.topic)}</span>
        <time dateTime={story.publishedAt}>{timeAgo(story.publishedAt, now)}</time>
      </p>
      <h1 className="story-title">{story.title}</h1>
      {story.image ? (
        <img src={story.image} alt="" style={{ width: "100%", borderRadius: "var(--radius)", maxHeight: 460, objectFit: "cover" }} />
      ) : null}
      {story.excerpt ? <p className="excerpt">{story.excerpt}</p> : null}
      <FollowBar title={story.title} excerpt={story.excerpt} generation={profile.generation} follows={profile.follows} />
      <p>
        This is the headline and short excerpt supplied by {story.sourceName}&apos;s RSS feed. The article itself stays on
        their site.
      </p>
      <Button asChild>
        <a href={story.url} target="_blank" rel="noopener noreferrer">
          Read the full story at {story.sourceName}
        </a>
      </Button>
      <ShareButtons title={story.title} url={story.url} />
    </article>
  );
}
