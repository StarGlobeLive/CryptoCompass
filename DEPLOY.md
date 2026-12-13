# Deploy CryptoCompass

No API keys are required to build or run the site. Bitcoin quotes use public endpoints (Kraken, then Coinbase, then CoinGecko) and fail quietly.

## Vercel (web)

1. Push this repository to GitHub (`StarGlobeLive/CryptoCompass` or whichever remote you import).
2. In Vercel, import the Git repository.
3. Framework preset: **Next.js**.
4. Root directory: **`apps/web`**.
5. Include source files outside the root directory (the default for a monorepo). The app depends on `packages/content`.
6. Install command:

```bash
cd ../.. && pnpm install --frozen-lockfile
```

7. Build command:

```bash
pnpm build
```

The working directory for the build stays `apps/web`, so `pnpm build` runs Next.js and writes `.next` where Vercel expects it. The install command moves to the workspace root first so `workspace:*` links resolve.

8. Output directory: leave the default (Next.js).
9. Environment variables: none.
10. Node.js 22.

`metadataBase`, the sitemap and robots read `NEXT_PUBLIC_SITE_URL` and fall back to `https://cryptocompass-eu.vercel.app`. Set `NEXT_PUBLIC_SITE_URL` (for example `https://cryptocompass.eu`) once a custom domain is live, then redeploy.

## EAS Update (Expo Go)

`EXPO_TOKEN` must be in the environment. It is not committed.

From `apps/mobile`:

```bash
cd apps/mobile
pnpm dlx eas-cli@latest init --id <project-id-if-reusing> --non-interactive --force
pnpm dlx eas-cli@latest update:configure --non-interactive
pnpm dlx eas-cli@latest update --branch production --message "CryptoCompass v1" --non-interactive --json > /tmp/eas-update.json
cd ../..
node scripts/refresh-expo-link.mjs /tmp/eas-update.json
```

The first `eas init` without `--id` creates the project. Copy the project id it prints into `apps/mobile/app.json` under `expo.extra.eas.projectId` if the CLI did not write it.

`eas update:configure` writes `expo.updates.url` (`https://u.expo.dev/<projectId>`) and links the `production` channel to the `production` branch.

Open the printed link in Expo Go:

```text
exp://u.expo.dev/<projectId>/group/<groupId>
```

The same link and a QR code are on the web route `/en/app` after `refresh-expo-link.mjs` and a web rebuild.

Runtime version policy is `sdkVersion`, so the update loads in the Expo Go app that matches this SDK (Expo SDK 58). Do not add native modules that Expo Go does not ship.

## Refresh the ESMA snapshot

```bash
node scripts/refresh-esma-register.mjs
```

That rewrites `packages/content/src/data/register.json`. Commit it. The platforms page shows `downloadedAt`.

## Regenerate the Europe map

Only needed if country borders should be rebuilt from Natural Earth:

```bash
node scripts/generate-europe-map.mjs /tmp/cc-data/countries-50m.json
```

## Local development

```bash
pnpm install
pnpm --filter @cryptoclarity/web dev
pnpm --filter @cryptoclarity/mobile start
```

The mobile app is meant to be opened in Expo Go.
