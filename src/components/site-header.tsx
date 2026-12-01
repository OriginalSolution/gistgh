"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { GistMark } from "@/components/gist-mark";
import { Button } from "@/components/ui/button";
import { COUNTRIES } from "@/lib/countries";
import { applyTheme } from "@/lib/themes";
import type { CountryCode, ViewerProfile } from "@/lib/types";

export function SiteHeader({ profile, heading = false }: { profile: ViewerProfile; heading?: boolean }) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const Title = heading ? "h1" : "p";

  async function toggleMode() {
    const current = document.documentElement.dataset.mode === "dark" ? "dark" : "light";
    const next = current === "dark" ? "light" : "dark";
    const generation = document.documentElement.dataset.generation || "house";
    applyTheme(generation, next);
    const url = new URL(window.location.href);
    url.searchParams.delete("mode");
    window.history.replaceState(null, "", url);
    await fetch("/api/prefs", {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ mode: next }),
    });
  }

  async function onCountry(country: CountryCode) {
    setPending(true);
    await fetch("/api/prefs", {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ country }),
    });
    router.push("/");
    router.refresh();
  }

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    applyTheme("house", document.documentElement.dataset.mode === "dark" ? "dark" : "light");
    router.push("/");
    router.refresh();
  }

  return (
    <header className="masthead">
      <a className="skip" href="#feed">
        Skip to headlines
      </a>
      <div className="wrap masthead-top">
        <Link href="/" className="brand">
          <GistMark size={40} />
          <span className="brand-text">
            <Title className="brand-lockup">
              <span className="gist-name">Gist</span>
              <span className="gist-gh">GH</span>
            </Title>
            <p className="subtitle">
              <span className="greet greet-house">Accra desk · live from the newsrooms</span>
              <span className="greet greet-alpha">Stories for young readers</span>
              <span className="greet greet-z">The loud feed</span>
              <span className="greet greet-millennial">A cleaner front page</span>
              <span className="greet greet-x">The daily brief</span>
              <span className="greet greet-boomer">Large type, plain layout</span>
            </p>
          </span>
        </Link>
        <div className="masthead-actions">
          <p className="gen-pill">
            <span className="pill-gen pill-house">All readers</span>
            <span className="pill-gen pill-alpha">Gen Alpha</span>
            <span className="pill-gen pill-z">Gen Z</span>
            <span className="pill-gen pill-millennial">Millennials</span>
            <span className="pill-gen pill-x">Gen X</span>
            <span className="pill-gen pill-boomer">Boomers</span>
            {" · "}
            <span className="pill-mode pill-light">Light</span>
            <span className="pill-mode pill-dark">Dark</span>
          </p>
          <label className="field" style={{ fontWeight: 600 }}>
            <span className="sr-only">Country</span>
            <select
              className="select"
              aria-label="Country"
              value={profile.country}
              disabled={pending}
              onChange={(event) => onCountry(event.target.value as CountryCode)}
            >
              {COUNTRIES.map((country) => (
                <option key={country.code} value={country.code}>
                  {country.name}
                  {country.enabled ? "" : " · soon"}
                </option>
              ))}
            </select>
          </label>
          <Button type="button" variant="outline" onClick={toggleMode}>
            <span className="when-light">Dark mode</span>
            <span className="when-dark">Light mode</span>
          </Button>
          {profile.authenticated ? (
            <>
              <Button asChild variant="ghost">
                <Link href="/settings">{profile.name}</Link>
              </Button>
              <Button type="button" variant="outline" onClick={logout}>
                Log out
              </Button>
            </>
          ) : (
            <>
              <Button asChild variant="ghost">
                <Link href="/login">Sign in</Link>
              </Button>
              <Button asChild>
                <Link href="/signup">Join</Link>
              </Button>
            </>
          )}
        </div>
      </div>
      <div className="flag-bar" aria-hidden="true">
        <span className="flag-red" />
        <span className="flag-gold" />
        <span className="flag-green" />
      </div>
    </header>
  );
}
