export type LicenseStatus = "free" | "needs-permission";

export type PersonPhoto = {
  /** Local WebP for free portraits, or a press URL that stays off until permission is granted. */
  imageUrl: string | null;
  /** Face centre in the original frame, 0–1. The shipped WebP is already cropped on this point. */
  focal: { x: number; y: number };
  author: string;
  license: string;
  licenseUrl: string;
  sourceUrl: string;
  sourcePageUrl: string;
  rightsHolder: string;
  licenseStatus: LicenseStatus;
  contact: string;
};

const CC_BY_SA_4 = "https://creativecommons.org/licenses/by-sa/4.0";
const CC_BY_2 = "https://creativecommons.org/licenses/by/2.0";
const CC_BY_SA_2 = "https://creativecommons.org/licenses/by-sa/2.0";
const CC_BY_3 = "https://creativecommons.org/licenses/by/3.0";

function freePhoto(partial: Omit<PersonPhoto, "licenseStatus">): PersonPhoto {
  return { ...partial, licenseStatus: "free" };
}

function pressPhoto(partial: Omit<PersonPhoto, "licenseStatus" | "imageUrl" | "focal" | "license" | "licenseUrl" | "author"> & { imageUrl?: string | null }): PersonPhoto {
  return {
    imageUrl: partial.imageUrl ?? null,
    focal: { x: 0.5, y: 0.4 },
    author: "",
    license: "All rights reserved",
    licenseUrl: "",
    sourceUrl: partial.sourceUrl,
    sourcePageUrl: partial.sourcePageUrl,
    rightsHolder: partial.rightsHolder,
    licenseStatus: "needs-permission",
    contact: partial.contact,
  };
}

export const PEOPLE_PHOTOS: Record<string, PersonPhoto> = {
  "black-sherif": freePhoto({
    imageUrl: "/people/black-sherif.webp",
    focal: { x: 0.5, y: 0.38 },
    author: "Oppong Ashmond",
    license: "CC BY-SA 4.0",
    licenseUrl: CC_BY_SA_4,
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Black_Sherif_in_Virginia.jpg",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Black_Sherif_in_Virginia.jpg",
    rightsHolder: "Oppong Ashmond",
    contact: "Already cleared (Commons). A higher-res press still: Black Sherif's management.",
  }),
  kidi: freePhoto({
    imageUrl: "/people/kidi.webp",
    focal: { x: 0.486, y: 0.34 },
    author: "Owula kpakpo",
    license: "CC BY-SA 4.0",
    licenseUrl: CC_BY_SA_4,
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Kidi_at_3_Music_Awards_22_45.jpg",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Kidi_at_3_Music_Awards_22_45.jpg",
    rightsHolder: "Owula kpakpo",
    contact: "Already cleared (Commons).",
  }),
  gyakie: freePhoto({
    imageUrl: "/people/gyakie.webp",
    focal: { x: 0.5, y: 0.42 },
    author: "Foster Aggor",
    license: "CC BY-SA 4.0",
    licenseUrl: CC_BY_SA_4,
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Gyakie_Ghanaian_Singer.jpg",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Gyakie_Ghanaian_Singer.jpg",
    rightsHolder: "Foster Aggor",
    contact: "Already cleared (Commons).",
  }),
  amaarae: freePhoto({
    imageUrl: "/people/amaarae.webp",
    focal: { x: 0.5, y: 0.4 },
    author: "Iamshiba",
    license: "CC BY-SA 4.0",
    licenseUrl: CC_BY_SA_4,
    sourceUrl: "https://commons.wikimedia.org/wiki/File:AmaaraeLive.jpg",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:AmaaraeLive.jpg",
    rightsHolder: "Iamshiba",
    contact: "Already cleared (Commons).",
  }),
  "wendy-shay": freePhoto({
    imageUrl: "/people/wendy-shay.webp",
    focal: { x: 0.5, y: 0.38 },
    author: "Acephoto",
    license: "CC BY-SA 4.0",
    licenseUrl: CC_BY_SA_4,
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Wendy_Addo.jpg",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Wendy_Addo.jpg",
    rightsHolder: "Acephoto",
    contact: "Already cleared (Commons).",
  }),
  "kofi-kinaata": freePhoto({
    imageUrl: "/people/kofi-kinaata.webp",
    focal: { x: 0.5, y: 0.36 },
    author: "Kwamevaughan",
    license: "CC BY-SA 4.0",
    licenseUrl: CC_BY_SA_4,
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Kofi-kinaata-b-w.jpg",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Kofi-kinaata-b-w.jpg",
    rightsHolder: "Kwamevaughan",
    contact: "Already cleared (Commons).",
  }),
  efya: freePhoto({
    imageUrl: "/people/efya.webp",
    focal: { x: 0.5, y: 0.4 },
    author: "Kwabena Akuamoah-Boateng",
    license: "CC BY-SA 2.0",
    licenseUrl: CC_BY_SA_2,
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Efya.jpg",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Efya.jpg",
    rightsHolder: "Kwabena Akuamoah-Boateng",
    contact: "Already cleared (Commons).",
  }),
  "nana-akufo-addo": freePhoto({
    imageUrl: "/people/nana-akufo-addo.webp",
    focal: { x: 0.5, y: 0.38 },
    author: "Graham Carlow / DFID",
    license: "CC BY 2.0",
    licenseUrl: CC_BY_2,
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Nana_Akufo_Addo,_Jan._2020.jpg",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Nana_Akufo_Addo,_Jan._2020.jpg",
    rightsHolder: "Graham Carlow / DFID",
    contact: "Already cleared (Commons).",
  }),
  "mahamudu-bawumia": freePhoto({
    imageUrl: "/people/mahamudu-bawumia.webp",
    focal: { x: 0.5, y: 0.4 },
    author: "Reda Raouchaia",
    license: "CC BY-SA 4.0",
    licenseUrl: CC_BY_SA_4,
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Mahamudu_Bawumia_(portrait).jpg",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Mahamudu_Bawumia_(portrait).jpg",
    rightsHolder: "Reda Raouchaia",
    contact: "Already cleared (Commons).",
  }),
  "jane-naana": freePhoto({
    imageUrl: "/people/jane-naana.webp",
    focal: { x: 0.5, y: 0.4 },
    author: "Richest Kid",
    license: "CC BY-SA 4.0",
    licenseUrl: CC_BY_SA_4,
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Jane_Naana_Opoku-Agyemang.jpg",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Jane_Naana_Opoku-Agyemang.jpg",
    rightsHolder: "Richest Kid",
    contact: "Already cleared (Commons).",
  }),
  "mensa-otabil": freePhoto({
    imageUrl: "/people/mensa-otabil.webp",
    focal: { x: 0.5, y: 0.4 },
    author: "Unknown author (released CC0)",
    license: "CC0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Mensa-otabil.jpg",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Mensa-otabil.jpg",
    rightsHolder: "Public domain (CC0)",
    contact: "Already cleared (Commons, CC0).",
  }),
  "jordan-ayew": freePhoto({
    imageUrl: "/people/jordan-ayew.webp",
    focal: { x: 0.5, y: 0.4 },
    author: "Bryan Berlin",
    license: "CC BY-SA 4.0",
    licenseUrl: CC_BY_SA_4,
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Jordan_Ayew_England_v_Ghana_23_June_2026-005.jpg",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Jordan_Ayew_England_v_Ghana_23_June_2026-005.jpg",
    rightsHolder: "Bryan Berlin",
    contact: "Already cleared (Commons).",
  }),
  "antoine-semenyo": freePhoto({
    imageUrl: "/people/antoine-semenyo.webp",
    focal: { x: 0.5, y: 0.4 },
    author: "Bryan Berlin",
    license: "CC BY-SA 4.0",
    licenseUrl: CC_BY_SA_4,
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Antoine_Semenyo_England_v_Ghana_23_June_2026-209_(cropped2).jpg",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Antoine_Semenyo_England_v_Ghana_23_June_2026-209_(cropped2).jpg",
    rightsHolder: "Bryan Berlin",
    contact: "Already cleared (Commons).",
  }),
  "thomas-partey": freePhoto({
    imageUrl: "/people/thomas-partey.webp",
    focal: { x: 0.5, y: 0.4 },
    author: "YantsImages",
    license: "CC BY-SA 4.0",
    licenseUrl: CC_BY_SA_4,
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Thomas_Partey_5_England_v_Ghana_at_2026_Fifa_World_Cup_by_YantsImages_02_(cropped).jpg",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Thomas_Partey_5_England_v_Ghana_at_2026_Fifa_World_Cup_by_YantsImages_02_(cropped).jpg",
    rightsHolder: "YantsImages",
    contact: "Already cleared (Commons).",
  }),
  "michael-essien": freePhoto({
    imageUrl: "/people/michael-essien.webp",
    focal: { x: 0.5, y: 0.4 },
    author: "Chelsea Debs",
    license: "CC BY-SA 2.0",
    licenseUrl: CC_BY_SA_2,
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Chelsea_Legends_1_Inter_Forever_4_(28453496098)_(cropped).jpg",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Chelsea_Legends_1_Inter_Forever_4_(28453496098)_(cropped).jpg",
    rightsHolder: "Chelsea Debs",
    contact: "Already cleared (Commons).",
  }),
  "wode-maya": freePhoto({
    imageUrl: "/people/wode-maya.webp",
    focal: { x: 0.5, y: 0.4 },
    author: "Ugandatimes.ug",
    license: "CC BY-SA 4.0",
    licenseUrl: CC_BY_SA_4,
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Wode_Maya_at_Ham%27s_Residence.jpg",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Wode_Maya_at_Ham%27s_Residence.jpg",
    rightsHolder: "Ugandatimes.ug",
    contact: "Already cleared (Commons).",
  }),
  "joselyn-dumas": freePhoto({
    imageUrl: "/people/joselyn-dumas.webp",
    focal: { x: 0.5, y: 0.4 },
    author: "Ameyaw Debrah",
    license: "CC BY 3.0",
    licenseUrl: CC_BY_3,
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Jocelyn_Dumas.jpg",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Jocelyn_Dumas.jpg",
    rightsHolder: "Ameyaw Debrah",
    contact: "Already cleared (Commons).",
  }),
  stonebwoy: freePhoto({
    imageUrl: "/people/stonebwoy.webp",
    focal: { x: 0.5, y: 0.4 },
    author: "Gilbertasante1234",
    license: "CC BY-SA 4.0",
    licenseUrl: CC_BY_SA_4,
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Stonebwoy_Burniton.JPG",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Stonebwoy_Burniton.JPG",
    rightsHolder: "Gilbertasante1234",
    contact: "Already cleared (Commons).",
  }),
  "sam-jonah": freePhoto({
    imageUrl: "/people/sam-jonah.webp",
    focal: { x: 0.5, y: 0.4 },
    author: "Unknown author (Commons)",
    license: "CC BY-SA 4.0",
    licenseUrl: CC_BY_SA_4,
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Sam_E._Jonah.jpg",
    sourcePageUrl: "https://commons.wikimedia.org/wiki/File:Sam_E._Jonah.jpg",
    rightsHolder: "Wikimedia Commons contributor",
    contact: "Already cleared (Commons).",
  }),
  "shatta-wale": pressPhoto({
    sourceUrl: "https://shattawale.com/",
    sourcePageUrl: "https://shattawale.com/",
    rightsHolder: "Shatta Movement",
    contact: "Shatta Movement via shattawale.com. Commons only has a logo, not a sharp portrait.",
  }),
  sarkodie: pressPhoto({
    sourceUrl: "https://en.wikipedia.org/wiki/Sarkodie_(rapper)",
    sourcePageUrl: "https://en.wikipedia.org/wiki/Sarkodie_(rapper)",
    rightsHolder: "Sarkcess Music",
    contact: "Sarkcess Music. The Commons still of Sarkodie did not yield a detectable face, so it is not shown.",
  }),
  "king-promise": pressPhoto({
    sourceUrl: "https://en.wikipedia.org/wiki/King_Promise",
    sourcePageUrl: "https://en.wikipedia.org/wiki/King_Promise",
    rightsHolder: "King Promise / 5Star Entertainment",
    contact: "5Star Entertainment or King Promise's management. No freely licensed portrait was found.",
  }),
  "daddy-lumba": pressPhoto({
    sourceUrl: "https://en.wikipedia.org/wiki/Daddy_Lumba",
    sourcePageUrl: "https://en.wikipedia.org/wiki/Daddy_Lumba",
    rightsHolder: "Daddy Lumba estate",
    contact: "The estate or label. The Commons file tagged as Daddy Lumba is a photo of a different artist and was rejected.",
  }),
  "kojo-antwi": pressPhoto({
    sourceUrl: "https://commons.wikimedia.org/wiki/File:KOJO_ANTWI.jpg",
    sourcePageUrl: "https://en.wikipedia.org/wiki/Kojo_Antwi",
    rightsHolder: "Kojo Antwi",
    contact: "Kojo Antwi's management. The Commons file is only 740×474, below the sharpness bar.",
  }),
  "amakye-dede": pressPhoto({
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Amakye_Dede.jpg",
    sourcePageUrl: "https://en.wikipedia.org/wiki/Amakye_Dede",
    rightsHolder: "Amakye Dede",
    contact: "Amakye Dede's management. The Commons file is a wide 800×478 shot, too short to crop a sharp face.",
  }),
  "john-mahama": pressPhoto({
    sourceUrl: "https://presidency.gov.gh/",
    sourcePageUrl: "https://presidency.gov.gh/",
    rightsHolder: "Office of the President of Ghana",
    contact: "Office of the President communications (presidency.gov.gh). The Commons portrait is only 611px on the short side.",
  }),
  "duncan-williams": pressPhoto({
    sourceUrl: "https://www.actionchapel.net/",
    sourcePageUrl: "https://www.actionchapel.net/",
    rightsHolder: "Action Chapel International",
    contact: "Action Chapel communications. The Commons file is 202px wide and was rejected.",
  }),
  "kwame-despite": pressPhoto({
    sourceUrl: "https://en.wikipedia.org/wiki/Kwame_Despite",
    sourcePageUrl: "https://en.wikipedia.org/wiki/Kwame_Despite",
    rightsHolder: "Despite Media",
    contact: "Despite Media Group. No Commons portrait was found.",
  }),
  "ernest-addison": pressPhoto({
    sourceUrl: "https://www.bog.gov.gh/",
    sourcePageUrl: "https://www.bog.gov.gh/",
    rightsHolder: "Bank of Ghana",
    contact: "Bank of Ghana communications (bog.gov.gh). No freely licensed portrait was found.",
  }),
  "mohammed-kudus": pressPhoto({
    sourceUrl: "https://commons.wikimedia.org/wiki/File:GAE_-_Ajax_-_52788309814_(Mohammed_Kudus).jpg",
    sourcePageUrl: "https://en.wikipedia.org/wiki/Mohammed_Kudus",
    rightsHolder: "Ajax / photographer on Commons",
    contact: "West Ham or the Ghana FA media desk for a solo press headshot. The sharp Commons frame is a group photo and was rejected.",
  }),
  "asamoah-gyan": pressPhoto({
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Asamoah_Gyan_(2014).jpg",
    sourcePageUrl: "https://en.wikipedia.org/wiki/Asamoah_Gyan",
    rightsHolder: "Asamoah Gyan",
    contact: "Gyan's management. The Commons file is 611×737, under the size bar for a sharp bubble.",
  }),
  "uncle-ato": pressPhoto({
    sourceUrl: "",
    sourcePageUrl: "",
    rightsHolder: "Uncle Ato",
    contact: "No Wikipedia or Commons portrait was found. Add imageUrl and a credit when a licensed kids-safe photo is available.",
  }),
  "john-dumelo": pressPhoto({
    sourceUrl: "https://en.wikipedia.org/wiki/John_Dumelo",
    sourcePageUrl: "https://en.wikipedia.org/wiki/John_Dumelo",
    rightsHolder: "John Dumelo",
    contact: "John Dumelo's office. No Commons portrait was found.",
  }),
  delay: pressPhoto({
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Deloris_Frimpong_Manso_-_Delay.jpg",
    sourcePageUrl: "https://en.wikipedia.org/wiki/Deloris_Frimpong_Manso",
    rightsHolder: "Deloris Frimpong Manso",
    contact: "Delay's production company. The Commons file is 582×843, under the size bar.",
  }),
};

export function unclearedImagesAllowed() {
  return process.env.NEXT_PUBLIC_ALLOW_UNCLEARED_IMAGES === "true" || process.env.ALLOW_UNCLEARED_IMAGES === "true";
}

export function portraitSrc(id: string, ownerUrl?: string | null) {
  if (ownerUrl) return ownerUrl;
  const photo = PEOPLE_PHOTOS[id];
  if (!photo?.imageUrl) return null;
  if (photo.licenseStatus === "free") return photo.imageUrl;
  return unclearedImagesAllowed() ? photo.imageUrl : null;
}
