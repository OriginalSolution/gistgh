"use client";

import { Button } from "@/components/ui/button";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="wrap" style={{ padding: "32px 0" }}>
      <section className="empty">
        <h1>The desk hit a snag</h1>
        <p>This page didn&apos;t finish. The newsrooms are still there.</p>
        <Button type="button" onClick={reset}>
          Try again
        </Button>
      </section>
    </main>
  );
}
