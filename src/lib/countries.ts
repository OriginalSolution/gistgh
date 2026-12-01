import { COUNTRY_CODES, type CountryCode } from "./types";

export const COUNTRIES: {
  code: CountryCode;
  name: string;
  enabled: boolean;
  note: string;
}[] = [
  {
    code: "gh",
    name: "Ghana",
    enabled: true,
    note: "Launch edition. Headlines are pulled from Ghanaian RSS feeds.",
  },
  {
    code: "ng",
    name: "Nigeria",
    enabled: false,
    note: "Add feeds with country: 'ng' in src/lib/feeds.ts, then set enabled: true.",
  },
  {
    code: "ke",
    name: "Kenya",
    enabled: false,
    note: "Add feeds with country: 'ke' in src/lib/feeds.ts, then set enabled: true.",
  },
  {
    code: "za",
    name: "South Africa",
    enabled: false,
    note: "Add feeds with country: 'za' in src/lib/feeds.ts, then set enabled: true.",
  },
];

export function isCountry(value: string): value is CountryCode {
  return (COUNTRY_CODES as readonly string[]).includes(value);
}

export function countryMeta(code: CountryCode) {
  return COUNTRIES.find((country) => country.code === code) ?? COUNTRIES[0];
}
