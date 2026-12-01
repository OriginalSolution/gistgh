"use client";

import { useLayoutEffect } from "react";

import { GistMark } from "@/components/gist-mark";

const LETTERS = [
  { char: "G", gold: false },
  { char: "i", gold: false },
  { char: "s", gold: false },
  { char: "t", gold: false },
  { char: "G", gold: true },
  { char: "H", gold: true },
];

function finishSplash() {
  const root = document.documentElement;
  root.dataset.splash = "off";
  try {
    localStorage.setItem("gistgh-splash", "1");
  } catch {
    /* private mode */
  }
  root.dataset.enter = "1";
  window.setTimeout(() => {
    if (root.dataset.enter === "1") delete root.dataset.enter;
  }, 1100);
}

function splashMode() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return "off";
  const params = new URLSearchParams(window.location.search);
  if (params.get("splash") === "0") return "off";
  const force = params.get("splash") === "1";
  let seen = false;
  try {
    seen = localStorage.getItem("gistgh-splash") === "1";
  } catch {
    seen = false;
  }
  const generation = document.documentElement.dataset.generation;
  if (force || !seen) return !force && (generation === "x" || generation === "boomer") ? "calm" : "full";
  return "short";
}

export function BreakingFlash() {
  useLayoutEffect(() => {
    const root = document.documentElement;
    const mode = root.dataset.splash || splashMode();
    root.dataset.splash = mode;
    if (mode !== "full" && mode !== "calm" && mode !== "short") return;
    const ms = mode === "full" ? 3480 : mode === "calm" ? 1580 : 520;
    const timer = window.setTimeout(finishSplash, ms);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="flash-splash">
      <button type="button" className="flash-skip" onClick={finishSplash}>
        Skip
      </button>
      <div className="flash-slash flash-slash-in" />
      <div className="flash-white" />
      <div className="flash-stage">
        <div className="flash-g">
          <GistMark size={168} />
          <span className="flash-streak" />
        </div>
        <p className="flash-word">
          {LETTERS.map((letter, index) => (
            <span key={`${letter.char}-${index}`} className={letter.gold ? "gh" : undefined} style={{ ["--i" as string]: index }}>
              {letter.char}
            </span>
          ))}
        </p>
        <p className="flash-tag">The gist starts here.</p>
      </div>
      <div className="flash-slash flash-slash-out" />
    </div>
  );
}
