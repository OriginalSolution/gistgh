import Link from "next/link";

import { SITE } from "@/lib/config";
import { FEEDS } from "@/lib/feeds";

export function SiteFooter() {
  const sources = [...new Map(FEEDS.filter((feed) => feed.enabled).map((feed) => [feed.sourceId, feed])).values()];
  return (
    <footer className="site-footer">
      <div className="wrap">
        <h2>Breaking News Ghana</h2>
        <p>
          Built for {SITE.owner} · {SITE.company} · Ghana. Headlines are fetched from public RSS feeds and link back to
          the original newsrooms. We don&apos;t republish full articles.
        </p>
        <ul className="footer-links">
          <li>
            <Link href="/about">About the desk</Link>
          </li>
          <li>
            <Link href="/settings">Generation and topics</Link>
          </li>
          <li>
            <Link href="/signup">Create an account</Link>
          </li>
          {sources.map((source) => (
            <li key={source.sourceId}>
              <a href={source.homepage} target="_blank" rel="noopener noreferrer">
                {source.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
