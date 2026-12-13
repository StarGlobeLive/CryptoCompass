# CryptoCompass

Europe-first explanations of crypto rules, written for people who hold bitcoin. One content package feeds a Next.js site and an Expo app.

Not legal, tax or financial advice.

## Workspace

- `apps/web` — Next.js App Router, Tailwind, deployed with root directory `apps/web`
- `apps/mobile` — Expo SDK 58, expo-router, dark UI, Expo Go via EAS Update
- `packages/content` — typed copy in English, Dutch, French and German, country cards, explainers, the ESMA snapshot and the Europe map

```bash
pnpm install
pnpm --filter @cryptoclarity/web dev
pnpm --filter @cryptoclarity/mobile start
```

See [DEPLOY.md](DEPLOY.md) for Vercel and EAS.

## What is verified

Facts in `packages/content` cite EUR-Lex, ESMA, the European Commission, FSMA, FPS Finance, BMF, Belastingdienst, impots.gouv.fr, FINMA, SIF, ESTV and Legimonaco, each with a last-checked date of 13 December 2026. Where a national rate or an EEA incorporation date was not confirmed, the card says so.

The ESMA interim register snapshot was downloaded on 13 December 2026. ESMA’s own page listed 10 December 2026 as the file update. Refresh with `node scripts/refresh-esma-register.mjs`.
