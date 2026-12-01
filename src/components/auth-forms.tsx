"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { GENERATIONS, generationFromYear } from "@/lib/generations";
import type { GenerationId } from "@/lib/types";

export function LoginForm() {
  const router = useRouter();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setPending(true);
    setError("");
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ identifier, password }),
    });
    const body = (await response.json().catch(() => null)) as { error?: string } | null;
    if (!response.ok) {
      setPending(false);
      setError(body?.error || "Could not sign in.");
      return;
    }
    router.push("/");
    router.refresh();
  }

  return (
    <form className="form-card form-grid" onSubmit={onSubmit}>
      <h1>Sign in</h1>
      <p>Use the email or phone on your Breaking News Ghana account.</p>
      {error ? <p className="error-banner">{error}</p> : null}
      <div className="field">
        <Label htmlFor="identifier">Email or phone</Label>
        <Input id="identifier" autoComplete="username" value={identifier} onChange={(event) => setIdentifier(event.target.value)} required />
      </div>
      <div className="field">
        <Label htmlFor="password">Password</Label>
        <Input id="password" type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} required />
      </div>
      <Button type="submit" disabled={pending}>
        {pending ? "Signing in…" : "Sign in"}
      </Button>
    </form>
  );
}

export function SignupForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [birthYear, setBirthYear] = useState("");
  const [generation, setGeneration] = useState<GenerationId>("millennial");
  const [error, setError] = useState("");
  const router = useRouter();
  const [pending, setPending] = useState(false);

  function onYear(value: string) {
    setBirthYear(value);
    const next = generationFromYear(Number(value));
    if (next) setGeneration(next);
  }

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setPending(true);
    setError("");
    const response = await fetch("/api/auth/signup", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        name,
        email,
        phone,
        password,
        generation,
        birthYear: birthYear ? Number(birthYear) : null,
      }),
    });
    const body = (await response.json().catch(() => null)) as { error?: string } | null;
    if (!response.ok) {
      setPending(false);
      setError(body?.error || "Could not create the account.");
      return;
    }
    router.push("/");
    router.refresh();
  }

  return (
    <form className="form-card form-grid" onSubmit={onSubmit}>
      <h1>Join the desk</h1>
      <p>Your name, a way to sign back in, and the generation that should shape your front page.</p>
      {error ? <p className="error-banner">{error}</p> : null}
      <div className="field">
        <Label htmlFor="name">Name</Label>
        <Input id="name" autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} required />
      </div>
      <div className="field">
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} />
      </div>
      <div className="field">
        <Label htmlFor="phone">Phone</Label>
        <Input id="phone" type="tel" autoComplete="tel" value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="024…" />
      </div>
      <div className="field">
        <Label htmlFor="password">Password</Label>
        <Input id="password" type="password" autoComplete="new-password" minLength={8} value={password} onChange={(event) => setPassword(event.target.value)} required />
      </div>
      <div className="field">
        <Label htmlFor="year">Birth year</Label>
        <Input id="year" inputMode="numeric" value={birthYear} onChange={(event) => onYear(event.target.value)} placeholder="1994" />
      </div>
      <fieldset className="field">
        <legend>Generation</legend>
        <div className="choice-grid">
          {GENERATIONS.map((item) => (
            <button
              key={item.id}
              type="button"
              className="gen-choice"
              aria-pressed={generation === item.id}
              onClick={() => setGeneration(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
        <p>{GENERATIONS.find((item) => item.id === generation)?.blurb}</p>
      </fieldset>
      <Button type="submit" disabled={pending}>
        {pending ? "Creating…" : "Create account"}
      </Button>
    </form>
  );
}
