"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { GENERATIONS } from "@/lib/generations";
import { applyTheme } from "@/lib/themes";
import type { GenerationId, ViewerProfile } from "@/lib/types";

export function GenerationBar({ profile }: { profile: ViewerProfile }) {
  const router = useRouter();
  const [pending, setPending] = useState<GenerationId | null>(null);
  const [error, setError] = useState("");

  async function pick(generation: GenerationId) {
    setPending(generation);
    setError("");
    const response = await fetch("/api/prefs", {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ generation }),
    });
    if (!response.ok) {
      setPending(null);
      setError("Could not save that generation. Try again.");
      return;
    }
    const mode = document.documentElement.dataset.mode === "dark" ? "dark" : "light";
    applyTheme(generation, mode);
    router.push("/");
    router.refresh();
  }

  if (profile.generation) return null;

  return (
    <div className="wrap gen-bar">
      <p>This is the full newsroom mix. Pick a generation and the front page changes.</p>
      <div className="gen-choices">
        {GENERATIONS.map((generation) => (
          <button
            key={generation.id}
            type="button"
            className="gen-choice"
            disabled={pending !== null}
            onClick={() => pick(generation.id)}
          >
            {pending === generation.id ? "Saving…" : generation.short}
          </button>
        ))}
      </div>
      {error ? <p className="error-banner">{error}</p> : null}
    </div>
  );
}
