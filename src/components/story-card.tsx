"use client";

import Link from "next/link";
import { useState } from "react";

import { FollowBar } from "@/components/follow-bar";
import { ShareButtons } from "@/components/share-buttons";
import { timeAgo } from "@/lib/personalize";
import { topicLabel } from "@/lib/topics";
import type { GenerationId, Story, TopicId } from "@/lib/types";
import { initials } from "@/lib/utils";

const ALPHA: Partial<Record<TopicId, string>> = {
  sports: "Sports",
  education: "Fun facts",
  tech: "Science",
  entertainment: "Fun",
  health: "Health",
  national: "Ghana",
  world: "World",
  lifestyle: "Life",
};

const ZED: Partial<Record<TopicId, string>> = {
  gossip: "Gist",
  entertainment: "Music",
  sports: "Sports",
  national: "Accra",
  lifestyle: "Viral",
  tech: "Tech",
  business: "Money",
  politics: "Power",
};

function tidyExcerpt(text: string) {
  const value = text.replace(/\s+/g, " ").trim();
  if (/^read more\b/i.test(value) && value.length < 48) return "";
  if (/^(continue reading|click here)\b/i.test(value)) return "";
  return value;
}

function CardImage({ src, label }: { src: string | null; label: string }) {
  const [ok, setOk] = useState(true);
  if (!src || !ok) return <span className="media-fallback">{label}</span>;
  return <img src={src} alt="" onError={() => setOk(false)} />;
}

export function StoryCard({
  story,
  now,
  featured = false,
  tone = 0,
  generation = null,
  follows = [],
  onFollows,
}: {
  story: Story;
  now: string;
  featured?: boolean;
  tone?: number;
  generation?: GenerationId | null;
  follows?: string[];
  onFollows?: (follows: string[]) => void;
}) {
  const Heading = featured ? "h2" : "h3";
  const excerpt = tidyExcerpt(story.excerpt);
  const alpha = ALPHA[story.topic] ?? topicLabel(story.topic);
  const zed = ZED[story.topic] ?? topicLabel(story.topic);
  return (
    <article className={`story-card tone-${tone % 4}${featured ? " featured" : ""}`}>
      <Link className="media-link" href={`/story/${story.id}`} tabIndex={-1} aria-hidden="true">
        <CardImage src={story.image} label={initials(story.sourceName)} />
      </Link>
      <div className="story-copy">
        <div className="story-head">
          <p className="kicker-row">
            <span className={`kicker topic-${story.topic}`}>
              <span className="label-default">{topicLabel(story.topic)}</span>
              <span className="label-alpha">{alpha}</span>
              <span className="label-z">{zed}</span>
            </span>
            <time dateTime={story.publishedAt}>{timeAgo(story.publishedAt, now)}</time>
          </p>
          <Heading className="story-title">
            <Link href={`/story/${story.id}`}>{story.title}</Link>
          </Heading>
        </div>
        <div className="story-foot">
          {excerpt ? <p className="excerpt">{excerpt}</p> : null}
          <FollowBar
            title={story.title}
            excerpt={story.excerpt}
            generation={generation}
            follows={follows}
            onChange={onFollows}
          />
          <p className="meta">
            <a className="source-link" href={story.url} target="_blank" rel="noopener noreferrer">
              {story.sourceName}
            </a>
          </p>
          <ShareButtons title={story.title} url={story.url} />
        </div>
      </div>
    </article>
  );
}
