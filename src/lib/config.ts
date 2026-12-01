export const SITE = {
  name: "Breaking News Ghana",
  shortName: "BN Ghana",
  description:
    "Live Ghana headlines from MyJoyOnline, Graphic Online, 3News, Adom Online, GBC and other newsrooms. Personalised by generation. Built for Joseph Osei, Medit USA LTD.",
  owner: "Joseph Osei",
  company: "Medit USA LTD",
  refreshMs: 6 * 60 * 1000,
  minForceMs: 45 * 1000,
  refreshLabel: "6 minutes",
};

export function siteUrl() {
  return process.env.NEXT_PUBLIC_SITE_URL || "http://127.0.0.1:43123";
}
