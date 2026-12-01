import Link from "next/link";

import { PEOPLE } from "@/lib/people";
import { PEOPLE_PHOTOS, portraitSrc } from "@/lib/people-photos";

export const metadata = { title: "Photo credits" };

export default function CreditsPage() {
  return (
    <main className="wrap" style={{ padding: "28px 0 64px" }}>
      <p className="kicker">GistGH</p>
      <h1>Photo credits</h1>
      <p>
        Live portraits are freely licensed files from Wikimedia Commons, face-cropped and saved as WebP. Anything still
        marked needs-permission stays off until <code>ALLOW_UNCLEARED_IMAGES</code> is turned on for that file.
      </p>
      <ul className="credit-list">
        {PEOPLE.map((person) => {
          const photo = PEOPLE_PHOTOS[person.id];
          const live = portraitSrc(person.id, person.imageUrl);
          return (
            <li key={person.id}>
              <Link href={`/people/${person.id}`}>{person.name}</Link>
              {" — "}
              {live ? "shown" : "initials"}
              {photo ? ` · ${photo.licenseStatus} · ${photo.license || "rights reserved"}` : ""}
              {photo?.author ? ` · ${photo.author}` : ""}
              {photo?.sourceUrl ? (
                <>
                  {" "}
                  <a href={photo.sourceUrl}>source</a>
                </>
              ) : null}
            </li>
          );
        })}
      </ul>
    </main>
  );
}
