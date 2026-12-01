import Link from "next/link";
import { Suspense } from "react";

import { SignupForm } from "@/components/auth-forms";
import { Chrome } from "@/components/chrome";
import { ChromeFallback } from "@/components/feed-fallback";
import { SiteFooter } from "@/components/site-footer";

export const instant = false;
export const metadata = { title: "Join", robots: { index: false, follow: false } };

export default function SignupPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <>
      <Suspense fallback={<ChromeFallback />}>
        <Chrome searchParams={searchParams} />
      </Suspense>
      <main className="wrap stack" style={{ padding: "24px 0 48px", maxWidth: 720 }}>
        <SignupForm />
        <p>
          Already have an account? <Link href="/login">Sign in</Link>
        </p>
      </main>
      <SiteFooter />
    </>
  );
}
