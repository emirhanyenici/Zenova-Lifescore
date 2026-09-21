# Zenova LifeScore — website

Marketing and legal site for the [Zenova LifeScore](https://github.com/emirhanyenici/Fitness-APP)
app, served at **https://zenovaapp.com**. Next.js 16 · React 19 · Tailwind 4.

## Pages

| Route | Purpose |
|-------|---------|
| `/` | Landing page (feature overview, download CTA) |
| `/about` | About |
| `/contact` | Support contact |
| `/privacy` | Privacy Policy — linked from the app (Profile, Paywall) and store listings |
| `/terms` | Terms of Service — linked from the app (Profile, Paywall) and store listings |
| `/delete-account` | Account deletion instructions (required by Google Play / App Store) |

The `/privacy` and `/terms` URLs are hardcoded in the app
(`app/(tabs)/profile.tsx`, `app/paywall.tsx`) — don't rename them.

## Keeping legal pages in sync with the app

Whenever the app adds a data flow or third-party service, update
`app/privacy/page.tsx` (and bump `LAST_UPDATED`). Currently disclosed:
Supabase, xAI (Grok), RevenueCat, PostHog, USDA FoodData Central,
Open Food Facts, ExerciseDB, wger, Apple Health / Health Connect, and the
opt-in leaderboard.

## Development

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm run lint
```

Once the app is publicly listed, replace the "Currently in beta" block in
`app/page.tsx` (`#download`) with App Store / Play Store badges.
