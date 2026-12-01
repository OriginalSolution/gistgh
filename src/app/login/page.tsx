import { Suspense } from "react";

import { LoginForm } from "@/components/auth-forms";
import { Chrome } from "@/components/chrome";
import { ChromeFallback } from "@/components/feed-fallback";
import { SiteFooter } from "@/components/site-footer";

export const instant = false;
export const metadata = { title: "Sign in", robots: { index: false, follow: false } };

export default function LoginPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <>
      <Suspense fallback={<ChromeFallback />}>
        <Chrome searchParams={searchParams} />
      </Suspense>
      <main className="wrap" style={{ padding: "24px 0 48px", maxWidth: 640 }}>
        <LoginForm />
      </main>
      <SiteFooter />
    </>
  );
}
