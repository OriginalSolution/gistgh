"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Search, UserRound } from "lucide-react";

import { GistMark } from "@/components/gist-mark";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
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
          <button
            type="button"
            className="icon-btn"
            aria-label="Search"
            onClick={() => {
              const root = document.documentElement;
              root.dataset.search = root.dataset.search === "open" ? "" : "open";
              const field = document.querySelector<HTMLInputElement>("#filters .search-field");
              field?.focus();
              document.getElementById("filters")?.scrollIntoView({ block: "nearest" });
            }}
          >
            <Search size={20} />
          </button>
          <Dialog>
            <DialogTrigger asChild>
              <button type="button" className="icon-btn" aria-label="Profile">
                <UserRound size={20} />
              </button>
            </DialogTrigger>
            <DialogContent>
              <DialogTitle>{profile.authenticated ? profile.name : "Your GistGH"}</DialogTitle>
              <DialogDescription>Country, appearance, and your account.</DialogDescription>
              <div className="profile-sheet">
                <label className="field">
                  Country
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
                  <span className="when-light">Switch to dark</span>
                  <span className="when-dark">Switch to light</span>
                </Button>
                {profile.authenticated ? (
                  <>
                    <Button asChild variant="outline">
                      <Link href="/settings">Topics and generation</Link>
                    </Button>
                    <Button type="button" variant="outline" onClick={logout}>
                      Log out
                    </Button>
                  </>
                ) : (
                  <>
                    <Button asChild variant="outline">
                      <Link href="/login">Sign in</Link>
                    </Button>
                    <Button asChild>
                      <Link href="/signup">Join</Link>
                    </Button>
                  </>
                )}
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </header>
  );
}
