# GistGH

Live Ghana headlines for Joseph Osei, Medit USA LTD. The site reads public RSS feeds, keeps the title, a short excerpt, the picture when the feed includes one, and a link to the original article. It does not scrape or republish full stories.

A first visit opens a five-step setup before sign-up: generation (with birth-year ranges), light or dark, people to follow, then interests. Choosing light uses the bright pastel onboarding; choosing dark switches that same flow to the near-black green-and-gold look. The front page is ready after that. Sign up to keep it. Guests who skip still get the mixed desk.

People live in `src/lib/people.ts` (`name`, `aliases`, `category`, `generations`, `kidSafe`). Suggestions use `generations`. Search covers the whole list, except Gen Alpha, which only searches kid-safe people. A headline that matches a followed name or alias is boosted and marked “Because you follow …”. The Following tab shows just those stories. Follow and unfollow also sit on the story itself.

Each generation has its own light theme and dark theme, and a feed that weighs the topics that group tends to read. Gen Alpha stays kid-safe: gossip and adult stories stay hidden.

Ghana is the launch edition. Nigeria, Kenya, and South Africa are already in the country switch so their feeds can be added later.

## Run it locally

The phone and web client is a Vite + React app. RSS, prefs and accounts are a small Node API in `server/`, the same split Betspapa uses. `ALLOW_UNCLEARED_IMAGES` stays false.

```bash
npm install
npm run dev
```

Open [http://127.0.0.1:43125](http://127.0.0.1:43125). The API listens on port 8787. The built files in `dist/` are what Capacitor packages, so the splash and onboarding open with no network. Headlines load from `/api/news` when the API is reachable.

```bash
npm run android:apk
```

That writes `android/app/build/outputs/apk/release/app-release.apk` (versionName 0.1.0, app id `com.gistgh.app`). Without a signing keystore the release build is signed with the Android debug key. GitHub Actions in `.github/workflows/release-apk.yml` does the same and attaches `app-release.apk` to the tag release.

Copy `.env.example` to `.env` if you do not already have one. The default database is SQLite at `prisma/dev.db`.

```bash
npm test          # topic tagging, dedupe, generation weights
npm run check-feeds
npm run lint
```

Headlines refresh about every 6 minutes. The Refresh button asks the server again, and it will not hammer the publishers more than once every 45 seconds.

## Accounts

Join from the front page. The password is stored as a hash. Preferences (generation, light or dark, country, topic weights) live in SQLite and in a `bng_prefs` cookie so the theme can paint before the page loads. Guests can set the same preferences; they are kept in the cookie until the browser clears it.

Set `AUTH_SECRET` to a long random string before any public deploy.

## Add or remove a feed

Feeds are listed in `src/lib/feeds.ts`. Each entry has a `url`, a `country` (`gh`, `ng`, `ke`, or `za`), and `enabled`.

To turn a newsroom on, set `enabled: true`. To drop one, set `enabled: false` or delete the entry. A `hint` such as `"sports"` nudges topic tagging when the feed's own categories are vague. Section feeds from the same newsroom share a `sourceId`, so MyJoyOnline Business and MyJoyOnline Sports show up as one source in the filter.

Checked on 1 December 2026 and left on:

- MyJoyOnline, including business and sports
- Graphic Online, including politics, sports, and showbiz
- 3News, including politics, business, sports, and showbiz
- Adom Online
- GBC Ghana Online
- Starr FM
- The Ghanaian Chronicle
- Daily Guide Network
- Ghanafuo
- Happy Ghana

Left off because they did not return RSS that day: Pulse Ghana (404), Citi Newsroom (Cloudflare), GhanaWeb (bot check), Modern Ghana (Cloudflare), YEN.com.gh (404/403), GhanaCelebrities (HTTP 500), Ameyaw Debrah (Cloudflare). Showbiz from Graphic, 3News, and Ghanafuo covers entertainment and gossip until those feeds answer again. The About page lists the same notes.

To add another country, put feeds in `src/lib/feeds.ts` with that country code, then set `enabled: true` for the country in `src/lib/countries.ts`.

## Themes

`src/lib/themes.ts` is the theme config: house (the guest desk), then Gen Alpha, Gen Z, Millennials, Gen X, and Boomers, each with `light` and `dark` tokens. Card layout is chosen by `card` (`playful`, `social`, `modern`, `magazine`, `newspaper`) and styled in `src/app/globals.css`.

Preview any variant without saving it:

`/?as=alpha&mode=light` · `as` is `alpha`, `z`, `millennial`, `x`, or `boomer`. `mode` is `light` or `dark`.

## Deploy

### Hostinger Node.js

Use a Node.js web app on a plan that keeps the project directory on disk (SQLite needs that).

- Node 20+
- Install / build: `npm install && npx prisma db push && npm run build`
- Start: `npm start` (or `next start -p $PORT` if the panel sets `PORT`)
- Environment: `DATABASE_URL=file:./dev.db`, `AUTH_SECRET`, `NEXT_PUBLIC_SITE_URL=https://your-domain`
- The database file is `prisma/dev.db`. Back it up with the site. One Node process is enough; each process keeps its own 6-minute feed cache.

### Vercel

SQLite on serverless does not keep accounts. Change the Prisma provider to `postgresql`, set `DATABASE_URL` to a Postgres connection string (Neon or similar), and run `npx prisma db push`. The schema uses plain strings, so it does not depend on SQLite-only types. Set `AUTH_SECRET` and `NEXT_PUBLIC_SITE_URL` in the project env.

## Phone and Android

The site is a PWA. On Chrome for Android: open the site, menu, **Install app** or **Add to Home screen**. `public/sw.js` registers a network-only worker so the install prompt has a service worker, and headlines are not frozen in a cache. Icons and the manifest live in `public/icons` and `src/app/manifest.ts`.

To wrap the hosted site as an Android app with Capacitor (the app loads the server, so RSS and accounts stay live):

```bash
npm install @capacitor/core @capacitor/cli @capacitor/android
```

Edit `capacitor.config.json` and set `server.url` to the public HTTPS origin. For a local debug build you can leave `http://127.0.0.1:43123` and `cleartext: true`.

```bash
npx cap add android
npx cap sync
npx cap open android
```

Android Studio builds the APK or AAB. The app id is `com.gistgh.app`.

A Trusted Web Activity (Bubblewrap / PWABuilder) is the other path: point it at the same HTTPS origin, and publish the Digital Asset Links file the tool gives you. Use that if you want the Play Store listing to be the installed website rather than a WebView shell.

## What a headline includes

Title, excerpt (trimmed to a short quote from the feed, never the full article), image when the feed provides one, source name, and a relative time. The source name and the story page both link out. Share buttons open WhatsApp, X, and Facebook with the original article URL.
