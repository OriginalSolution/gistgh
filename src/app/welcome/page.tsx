import { Suspense } from "react";

import { Onboarding } from "@/components/onboarding";
import type { Mode } from "@/lib/types";

export const metadata = { title: "Set up your front page", robots: { index: false, follow: false } };

export default function WelcomePage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <Suspense fallback={<main className="welcome welcome-light" />}>
      <WelcomeBoot searchParams={searchParams} />
    </Suspense>
  );
}

async function WelcomeBoot({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const query = await searchParams;
  const modeValue = Array.isArray(query.mode) ? query.mode[0] : query.mode;
  const stepValue = Array.isArray(query.step) ? query.step[0] : query.step;
  const mode: Mode = modeValue === "dark" ? "dark" : "light";
  const step = Math.min(4, Math.max(0, Number(stepValue ?? 0) || 0));
  return <Onboarding initialMode={mode} initialStep={step} />;
}
