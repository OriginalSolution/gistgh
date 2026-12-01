import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { initialsOf, personById } from "@/lib/people";
import { PEOPLE_PHOTOS, portraitSrc } from "@/lib/people-photos";

export default function Page({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<main className="wrap">Loading portrait…</main>}>
      <PersonPage params={params} />
    </Suspense>
  );
}

async function PersonPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const person = personById(id);
  if (!person) notFound();
  const photo = PEOPLE_PHOTOS[person.id];
  const src = portraitSrc(person.id, person.imageUrl);
  return (
    <main className="wrap person-profile" style={{ padding: "28px 0 64px" }}>
      <p>
        <Link href="/credits">All photo credits</Link>
      </p>
      <div className="profile-row">
        <div className="profile-face">
          {src ? <Image src={src} alt="" fill sizes="240px" className="bubble-photo" /> : <span>{initialsOf(person.name)}</span>}
        </div>
        <div>
          <h1>{person.name}</h1>
          <p>{person.category}</p>
          {photo ? (
            <>
              <p>
                Status: {photo.licenseStatus}. {photo.license || "All rights reserved."}
              </p>
              {photo.author ? <p>Credit: {photo.author}</p> : null}
              {photo.rightsHolder ? <p>Rights holder: {photo.rightsHolder}</p> : null}
              {photo.sourceUrl ? (
                <p>
                  <a href={photo.sourceUrl}>View the source file</a>
                </p>
              ) : null}
              {photo.licenseUrl ? (
                <p>
                  <a href={photo.licenseUrl}>Licence</a>
                </p>
              ) : null}
              <p>{photo.contact}</p>
            </>
          ) : (
            <p>No photo is configured yet. Add imageUrl and a credit on this person when you have one.</p>
          )}
        </div>
      </div>
    </main>
  );
}
