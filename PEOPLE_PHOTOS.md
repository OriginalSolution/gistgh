# People photos

Live bubbles use only `licenseStatus: free` files. Those are face-cropped 480px WebP copies of Wikimedia Commons originals (about 4× a 120px bubble). `ALLOW_UNCLEARED_IMAGES` and `NEXT_PUBLIC_ALLOW_UNCLEARED_IMAGES` default to `false`, so `needs-permission` rows stay as initials until you add a permitted `imageUrl` on the person or flip the flag after a rights holder says yes.

Edit credits in `src/lib/people-photos.ts`. A per-person `imageUrl` on `src/lib/people.ts` overrides that file when you have your own licensed still.

| Person | Chosen photo | Source | Rights holder | Status | Who to contact |
| --- | --- | --- | --- | --- | --- |
| Black Sherif | `/people/black-sherif.webp` | [Black Sherif in Virginia](https://commons.wikimedia.org/wiki/File:Black_Sherif_in_Virginia.jpg) | Oppong Ashmond | free (CC BY-SA 4.0) | Cleared. Press still: his management. |
| KiDi | `/people/kidi.webp` | [KiDi at 3Music Awards](https://commons.wikimedia.org/wiki/File:Kidi_at_3_Music_Awards_22_45.jpg) | Owula kpakpo | free (CC BY-SA 4.0) | Cleared. |
| Gyakie | `/people/gyakie.webp` | [Gyakie](https://commons.wikimedia.org/wiki/File:Gyakie_Ghanaian_Singer.jpg) | Foster Aggor | free (CC BY-SA 4.0) | Cleared. |
| Amaarae | `/people/amaarae.webp` | [Amaarae live](https://commons.wikimedia.org/wiki/File:AmaaraeLive.jpg) | Iamshiba | free (CC BY-SA 4.0) | Cleared. |
| Wendy Shay | `/people/wendy-shay.webp` | [Wendy Addo](https://commons.wikimedia.org/wiki/File:Wendy_Addo.jpg) | Acephoto | free (CC BY-SA 4.0) | Cleared. |
| Kofi Kinaata | `/people/kofi-kinaata.webp` | [Kofi Kinaata](https://commons.wikimedia.org/wiki/File:Kofi-kinaata-b-w.jpg) | Kwamevaughan | free (CC BY-SA 4.0) | Cleared. |
| Efya | `/people/efya.webp` | [Efya](https://commons.wikimedia.org/wiki/File:Efya.jpg) | Kwabena Akuamoah-Boateng | free (CC BY-SA 2.0) | Cleared. |
| Nana Akufo-Addo | `/people/nana-akufo-addo.webp` | [Akufo-Addo, Jan 2020](https://commons.wikimedia.org/wiki/File:Nana_Akufo_Addo,_Jan._2020.jpg) | Graham Carlow / DFID | free (CC BY 2.0) | Cleared. |
| Mahamudu Bawumia | `/people/mahamudu-bawumia.webp` | [Bawumia portrait](https://commons.wikimedia.org/wiki/File:Mahamudu_Bawumia_(portrait).jpg) | Reda Raouchaia | free (CC BY-SA 4.0) | Cleared. |
| Jane Naana Opoku-Agyemang | `/people/jane-naana.webp` | [Jane Naana](https://commons.wikimedia.org/wiki/File:Jane_Naana_Opoku-Agyemang.jpg) | Richest Kid | free (CC BY-SA 4.0) | Cleared. |
| Mensa Otabil | `/people/mensa-otabil.webp` | [Mensa Otabil](https://commons.wikimedia.org/wiki/File:Mensa-otabil.jpg) | Public domain | free (CC0) | Cleared. |
| Jordan Ayew | `/people/jordan-ayew.webp` | [Jordan Ayew, England v Ghana](https://commons.wikimedia.org/wiki/File:Jordan_Ayew_England_v_Ghana_23_June_2026-005.jpg) | Bryan Berlin | free (CC BY-SA 4.0) | Cleared. |
| Antoine Semenyo | `/people/antoine-semenyo.webp` | [Antoine Semenyo](https://commons.wikimedia.org/wiki/File:Antoine_Semenyo_England_v_Ghana_23_June_2026-209_(cropped2).jpg) | Bryan Berlin | free (CC BY-SA 4.0) | Cleared. |
| Thomas Partey | `/people/thomas-partey.webp` | [Thomas Partey](https://commons.wikimedia.org/wiki/File:Thomas_Partey_5_England_v_Ghana_at_2026_Fifa_World_Cup_by_YantsImages_02_(cropped).jpg) | YantsImages | free (CC BY-SA 4.0) | Cleared. |
| Michael Essien | `/people/michael-essien.webp` | [Michael Essien](https://commons.wikimedia.org/wiki/File:Chelsea_Legends_1_Inter_Forever_4_(28453496098)_(cropped).jpg) | Chelsea Debs | free (CC BY-SA 2.0) | Cleared. |
| Wode Maya | `/people/wode-maya.webp` | [Wode Maya](https://commons.wikimedia.org/wiki/File:Wode_Maya_at_Ham%27s_Residence.jpg) | Ugandatimes.ug | free (CC BY-SA 4.0) | Cleared. |
| Joselyn Dumas | `/people/joselyn-dumas.webp` | [Joselyn Dumas](https://commons.wikimedia.org/wiki/File:Jocelyn_Dumas.jpg) | Ameyaw Debrah | free (CC BY 3.0) | Cleared. |
| Stonebwoy | `/people/stonebwoy.webp` | [Stonebwoy](https://commons.wikimedia.org/wiki/File:Stonebwoy_Burniton.JPG) | Gilbertasante1234 | free (CC BY-SA 4.0) | Cleared. Burniton Music Group can supply a newer press still. |
| Sam Jonah | `/people/sam-jonah.webp` | [Sam E. Jonah](https://commons.wikimedia.org/wiki/File:Sam_E._Jonah.jpg) | Commons contributor | free (CC BY-SA 4.0) | Cleared. |
| Shatta Wale | none live | [shattawale.com](https://shattawale.com/) | Shatta Movement | needs-permission | Shatta Movement. Commons only has a logo. |
| Sarkodie | none live | [Wikipedia](https://en.wikipedia.org/wiki/Sarkodie_(rapper)) | Sarkcess Music | needs-permission | Sarkcess Music. The Commons still had no detectable face. |
| King Promise | none live | no stable press file found | 5Star Entertainment | needs-permission | 5Star Entertainment or his management. |
| Daddy Lumba | none live | [Wikipedia](https://en.wikipedia.org/wiki/Daddy_Lumba) | Estate | needs-permission | The estate. A Commons file under his name is a different artist and was rejected. |
| Kojo Antwi | none live | [KOJO ANTWI.jpg](https://commons.wikimedia.org/wiki/File:KOJO_ANTWI.jpg) (740×474, rejected) | Kojo Antwi | needs-permission | His management, for a larger press portrait. |
| Amakye Dede | none live | [Amakye Dede.jpg](https://commons.wikimedia.org/wiki/File:Amakye_Dede.jpg) (too wide, rejected) | Amakye Dede | needs-permission | His management. |
| John Mahama | none live | [presidency.gov.gh](https://presidency.gov.gh/) | Office of the President | needs-permission | Presidency communications. Commons copy is under 700px. |
| Duncan-Williams | none live | [actionchapel.net](https://www.actionchapel.net/) | Action Chapel International | needs-permission | Action Chapel. Commons file is 202px wide. |
| Kwame Despite | none live | [Wikipedia](https://en.wikipedia.org/wiki/Kwame_Despite) | Despite Media | needs-permission | Despite Media. No Commons portrait. |
| Ernest Addison | none live | [bog.gov.gh](https://www.bog.gov.gh/) | Bank of Ghana | needs-permission | Bank of Ghana communications. |
| Mohammed Kudus | none live | [group frame on Commons](https://commons.wikimedia.org/wiki/File:GAE_-_Ajax_-_52788309814_(Mohammed_Kudus).jpg) (rejected, more than one face) | Club / photographer | needs-permission | West Ham or GFA media for a solo headshot. |
| Asamoah Gyan | none live | [2014 file](https://commons.wikimedia.org/wiki/File:Asamoah_Gyan_(2014).jpg) (611px, rejected) | Asamoah Gyan | needs-permission | His management. |
| Uncle Ato | none live | none found | Uncle Ato | needs-permission | No Wikipedia or Commons portrait. Add a kids-safe licensed photo on the person record. |
| John Dumelo | none live | [Wikipedia](https://en.wikipedia.org/wiki/John_Dumelo) | John Dumelo | needs-permission | His office. No Commons portrait. |
| Delay | none live | [Commons file](https://commons.wikimedia.org/wiki/File:Deloris_Frimpong_Manso_-_Delay.jpg) (582px, rejected) | Deloris Frimpong Manso | needs-permission | Her production company, for a larger still. |

Gen Alpha suggestions only include people marked `kidSafe` (athletes and Uncle Ato). Adult artists never appear in that row or in Alpha search.
