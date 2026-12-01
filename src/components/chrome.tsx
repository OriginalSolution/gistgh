import { connection } from "next/server";

import { GenerationBar } from "@/components/generation-bar";
import { SiteHeader } from "@/components/site-header";
import { getViewer, overridesFromQuery } from "@/lib/viewer";

export async function Chrome({
  searchParams,
  heading = false,
  showGeneration = false,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
  heading?: boolean;
  showGeneration?: boolean;
}) {
  await connection();
  const profile = await getViewer(overridesFromQuery(await searchParams));
  return (
    <>
      <SiteHeader profile={profile} heading={heading} />
      {showGeneration ? <GenerationBar profile={profile} /> : null}
    </>
  );
}
