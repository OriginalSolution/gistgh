import type { GenerationId, Mode } from "./types";

export type ThemeKey = GenerationId | "house";

export type CardStyle = "house" | "playful" | "social" | "modern" | "magazine" | "newspaper";

export type ThemeTokens = {
  "--bg": string;
  "--surface": string;
  "--text": string;
  "--muted": string;
  "--accent": string;
  "--accent-2": string;
  "--accent-text": string;
  "--breaking": string;
  "--breaking-text": string;
  "--border": string;
  "--shadow": string;
  "--radius": string;
  "--scale": string;
  "--border-width": string;
  "--font-display": string;
  "--font-body": string;
  "--display-weight": string;
  "--line": string;
};

export type ThemeFamily = {
  key: ThemeKey;
  label: string;
  card: CardStyle;
  light: ThemeTokens;
  dark: ThemeTokens;
};

const display = {
  newsreader: 'var(--font-newsreader), Georgia, "Times New Roman", serif',
  outfit: 'var(--font-outfit), "Segoe UI", sans-serif',
  fredoka: 'var(--font-fredoka), "Trebuchet MS", sans-serif',
  nunito: 'var(--font-nunito), "Trebuchet MS", sans-serif',
  syne: 'var(--font-syne), "Arial Black", sans-serif',
  fraunces: 'var(--font-fraunces), Georgia, serif',
  playfair: 'var(--font-playfair), Georgia, "Times New Roman", serif',
  source: 'var(--font-source), "Segoe UI", sans-serif',
  barlow: 'var(--font-barlow), "Arial Narrow", sans-serif',
};

function pair(
  shared: Partial<ThemeTokens> & Pick<ThemeTokens, "--font-display" | "--font-body" | "--display-weight" | "--radius" | "--scale" | "--border-width" | "--line">,
  light: Partial<ThemeTokens>,
  dark: Partial<ThemeTokens>,
): { light: ThemeTokens; dark: ThemeTokens } {
  return {
    light: { ...shared, ...light } as ThemeTokens,
    dark: { ...shared, ...dark } as ThemeTokens,
  };
}

const house = pair(
  {
    "--font-display": display.barlow,
    "--font-body": display.outfit,
    "--display-weight": "650",
    "--radius": "16px",
    "--scale": "1",
    "--border-width": "1px",
    "--line": "1.45",
  },
  {
    "--bg": "#f7f3ea",
    "--surface": "#fffdf8",
    "--text": "#102117",
    "--muted": "#4d5e55",
    "--accent": "#006B3F",
    "--accent-2": "#C8960A",
    "--accent-text": "#ffffff",
    "--breaking": "#CE1126",
    "--breaking-text": "#ffffff",
    "--border": "#e2d5b8",
    "--shadow": "0 10px 30px rgba(16, 33, 23, 0.06)",
  },
  {
    "--bg": "#07080c",
    "--surface": "#12151c",
    "--text": "#f6f1e4",
    "--muted": "#c5d0c6",
    "--accent": "#FCD116",
    "--accent-2": "#CE1126",
    "--accent-text": "#102117",
    "--breaking": "#CE1126",
    "--breaking-text": "#ffffff",
    "--border": "#234232",
    "--shadow": "none",
  },
);

const alpha = pair(
  {
    "--font-display": display.barlow,
    "--font-body": display.outfit,
    "--display-weight": "700",
    "--radius": "22px",
    "--scale": "1.02",
    "--border-width": "0px",
    "--line": "1.35",
  },
  {
    "--bg": "#ffffff",
    "--surface": "#fff0f3",
    "--text": "#1a1230",
    "--muted": "#5c4d68",
    "--accent": "#ef3b4a",
    "--accent-2": "#3ecfb2",
    "--accent-text": "#ffffff",
    "--breaking": "#ef3b4a",
    "--breaking-text": "#ffffff",
    "--border": "transparent",
    "--shadow": "0 8px 18px rgba(80, 40, 70, 0.08)",
  },
  {
    "--bg": "#07080c",
    "--surface": "#12151c",
    "--text": "#fff7fb",
    "--muted": "#e4d7ff",
    "--accent": "#ff4d6a",
    "--accent-2": "#3ee0c3",
    "--accent-text": "#1a1038",
    "--breaking": "#ef3b4a",
    "--breaking-text": "#ffffff",
    "--border": "transparent",
    "--shadow": "0 10px 24px rgba(0, 0, 0, 0.28)",
  },
);

const z = pair(
  {
    "--font-display": display.barlow,
    "--font-body": display.outfit,
    "--display-weight": "700",
    "--radius": "18px",
    "--scale": "1",
    "--border-width": "0px",
    "--line": "1.25",
  },
  {
    "--bg": "#ffffff",
    "--surface": "#111111",
    "--text": "#111111",
    "--muted": "#5c5c5c",
    "--accent": "#ff2f92",
    "--accent-2": "#7a3cff",
    "--accent-text": "#ffffff",
    "--breaking": "#ff2f92",
    "--breaking-text": "#ffffff",
    "--border": "#f0f0f0",
    "--shadow": "0 12px 28px rgba(0, 0, 0, 0.12)",
  },
  {
    "--bg": "#07080c",
    "--surface": "#12151c",
    "--text": "#f7f7fb",
    "--muted": "#c9c4d6",
    "--accent": "#ff2f92",
    "--accent-2": "#b026ff",
    "--accent-text": "#ffffff",
    "--breaking": "#ff2f92",
    "--breaking-text": "#ffffff",
    "--border": "#2a2a33",
    "--shadow": "0 0 0 1px rgba(255, 47, 146, 0.35), 0 16px 40px rgba(176, 38, 255, 0.18)",
  },
);

const millennial = pair(
  {
    "--font-display": display.barlow,
    "--font-body": display.outfit,
    "--display-weight": "700",
    "--radius": "14px",
    "--scale": "1",
    "--border-width": "1px",
    "--line": "1.5",
  },
  {
    "--bg": "#ffffff",
    "--surface": "#ffffff",
    "--text": "#121212",
    "--muted": "#5e6a66",
    "--accent": "#0e7c72",
    "--accent-2": "#e11d2e",
    "--accent-text": "#ffffff",
    "--breaking": "#e11d2e",
    "--breaking-text": "#ffffff",
    "--border": "#e6e6e6",
    "--shadow": "none",
  },
  {
    "--bg": "#07080c",
    "--surface": "#12151c",
    "--text": "#f5f5f5",
    "--muted": "#b7b7b7",
    "--accent": "#14978a",
    "--accent-2": "#e11d2e",
    "--accent-text": "#ffffff",
    "--breaking": "#e11d2e",
    "--breaking-text": "#ffffff",
    "--border": "#2a2a2a",
    "--shadow": "none",
  },
);

const genX = pair(
  {
    "--font-display": display.newsreader,
    "--font-body": display.source,
    "--display-weight": "650",
    "--radius": "2px",
    "--scale": "1",
    "--border-width": "0px",
    "--line": "1.35",
  },
  {
    "--bg": "#f7f8fa",
    "--surface": "#ffffff",
    "--text": "#161616",
    "--muted": "#5c6570",
    "--accent": "#d0121c",
    "--accent-2": "#1d4e89",
    "--accent-text": "#ffffff",
    "--breaking": "#d0121c",
    "--breaking-text": "#ffffff",
    "--border": "#e3e6ea",
    "--shadow": "none",
  },
  {
    "--bg": "#07080c",
    "--surface": "#12151c",
    "--text": "#f4f7fb",
    "--muted": "#c5d0e0",
    "--accent": "#e10600",
    "--accent-2": "#9ec1ff",
    "--accent-text": "#ffffff",
    "--breaking": "#e10600",
    "--breaking-text": "#ffffff",
    "--border": "#2a3854",
    "--shadow": "none",
  },
);

const boomer = pair(
  {
    "--font-display": display.playfair,
    "--font-body": display.newsreader,
    "--display-weight": "700",
    "--radius": "0px",
    "--scale": "1.08",
    "--border-width": "0px",
    "--line": "1.4",
  },
  {
    "--bg": "#f3eee4",
    "--surface": "#f7f3ea",
    "--text": "#1a140c",
    "--muted": "#3d3428",
    "--accent": "#c41212",
    "--accent-2": "#1a140c",
    "--accent-text": "#fffaf2",
    "--breaking": "#c41212",
    "--breaking-text": "#fffaf2",
    "--border": "#1a140c",
    "--shadow": "none",
  },
  {
    "--bg": "#07080c",
    "--surface": "#12151c",
    "--text": "#f6f1e6",
    "--muted": "#e4dccb",
    "--accent": "#c41212",
    "--accent-2": "#f6f1e6",
    "--accent-text": "#fffaf2",
    "--breaking": "#c41212",
    "--breaking-text": "#fffaf2",
    "--border": "#f6f1e6",
    "--shadow": "none",
  },
);

export const THEMES: Record<ThemeKey, ThemeFamily> = {
  house: { key: "house", label: "Ghana desk", card: "house", ...house },
  alpha: { key: "alpha", label: "Gen Alpha", card: "playful", ...alpha },
  z: { key: "z", label: "Gen Z", card: "social", ...z },
  millennial: { key: "millennial", label: "Millennials", card: "modern", ...millennial },
  x: { key: "x", label: "Gen X", card: "magazine", ...genX },
  boomer: { key: "boomer", label: "Boomers", card: "newspaper", ...boomer },
};

export const THEME_KEYS = Object.keys(THEMES) as ThemeKey[];

export function isThemeKey(value: string): value is ThemeKey {
  return value in THEMES;
}

export function applyThemeFromLocation() {
  if (typeof window === "undefined") return;
  const query = new URLSearchParams(window.location.search);
  const row = document.cookie.split("; ").find((part) => part.startsWith("bng_prefs="));
  let prefs: { generation?: string | null; mode?: string | null } = {};
  if (row) {
    try {
      prefs = JSON.parse(decodeURIComponent(row.slice("bng_prefs=".length))) as typeof prefs;
    } catch {
      prefs = {};
    }
  }
  const generation = query.get("as") || prefs.generation || "house";
  const requested = query.get("mode") || prefs.mode;
  let mode: Mode = "light";
  if (requested === "dark" || requested === "light") mode = requested;
  else if (window.matchMedia("(prefers-color-scheme: dark)").matches) mode = "dark";
  applyTheme(generation, mode);
}

export function applyTheme(generation: string, mode: Mode) {
  if (typeof document === "undefined") return;
  const key: ThemeKey = isThemeKey(generation) ? generation : "house";
  const theme = THEMES[key];
  const vars = theme[mode];
  const root = document.documentElement;
  root.dataset.generation = key;
  root.dataset.mode = mode;
  root.dataset.card = theme.card;
  root.style.colorScheme = mode;
  let style = document.getElementById("bng-theme");
  if (!style) {
    style = document.createElement("style");
    style.id = "bng-theme";
    document.head.appendChild(style);
  }
  const body = Object.entries(vars)
    .map(([name, value]) => `${name}:${value}`)
    .join(";");
  style.textContent = `:root{color-scheme:${mode};${body}}`;
}

export function themeBootScript() {
  const payload: Record<string, { card: CardStyle; light: ThemeTokens; dark: ThemeTokens }> = {};
  for (const theme of Object.values(THEMES)) {
    payload[theme.key] = { card: theme.card, light: theme.light, dark: theme.dark };
  }
  return `(() => {
    try {
      var THEMES = ${JSON.stringify(payload)};
      var q = new URLSearchParams(location.search);
      var row = document.cookie.split("; ").find(function (part) { return part.indexOf("bng_prefs=") === 0; });
      var prefs = {};
      if (row) {
        try { prefs = JSON.parse(decodeURIComponent(row.slice("bng_prefs=".length))); } catch (e) {}
      }
      var generation = q.get("as") || prefs.generation || "house";
      if (!THEMES[generation]) generation = "house";
      var mode = q.get("mode") || prefs.mode;
      if (mode !== "light" && mode !== "dark") {
        mode = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
      }
      var theme = THEMES[generation];
      var vars = theme[mode];
      var root = document.documentElement;
      root.dataset.generation = generation;
      root.dataset.mode = mode;
      root.dataset.card = theme.card;
      root.style.colorScheme = mode;
      var style = document.getElementById("bng-theme");
      if (!style) {
        style = document.createElement("style");
        style.id = "bng-theme";
        document.head.appendChild(style);
      }
      var css = Object.keys(vars).map(function (key) { return key + ":" + vars[key]; }).join(";");
      style.textContent = ":root{color-scheme:" + mode + ";" + css + "}";
      var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      var splash = "off";
      if (!reduce) {
        var force = q.get("splash") === "1";
        var skip = q.get("splash") === "0";
        var seen = false;
        try { seen = localStorage.getItem("gistgh-splash") === "1"; } catch (e) {}
        if (skip) splash = "off";
        else if (force || !seen) splash = !force && (generation === "x" || generation === "boomer") ? "calm" : "full";
        else splash = "short";
      }
      root.dataset.splash = splash;
    } catch (err) {}
  })();`;
}
