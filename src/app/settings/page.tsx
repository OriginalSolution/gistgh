import { connection } from "next/server";
import { Suspense } from "react";

import { ChromeFallback } from "@/components/feed-fallback";
import { SettingsForm } from "@/components/settings-form";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { prisma } from "@/lib/db";
import { getViewer, overridesFromQuery } from "@/lib/viewer";

export const instant = false;
export const metadata = { title: "Settings", robots: { index: false, follow: false } };

export default function SettingsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <>
      <Suspense fallback={<ChromeFallback />}>
        <SettingsScreen searchParams={searchParams} />
      </Suspense>
      <SiteFooter />
    </>
  );
}

async function SettingsScreen({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await connection();
  const profile = await getViewer(overridesFromQuery(await searchParams));
  const user = profile.userId ? await prisma.user.findUnique({ where: { id: profile.userId } }) : null;
  return (
    <>
      <SiteHeader profile={profile} />
      <main className="wrap" style={{ padding: "24px 0 48px", maxWidth: 760 }}>
        <SettingsForm profile={profile} birthYear={user?.birthYear ?? null} />
      </main>
    </>
  );
}
