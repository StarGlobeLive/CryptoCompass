# Register refresh, change log, alerts

## What runs now (no setup needed)
- **Live counts and pending changes:** the home page, /[locale]/changes, /changes.json, /feed.xml and /x-drafts re-read ESMA's interim MiCA CSVs at most once a day (Next.js ISR, revalidate 86400). Anything new versus the committed snapshot shows as "detected today, not yet in the dated history". If ESMA is unreachable, the committed snapshot is used.
- **Dated history:** packages/content/src/data/changelog.json. Baseline: 14 Dec 2026 (426 CASPs, 221 flagged, 51 EMT/ART issuers, 1,046 white papers; ESMA files of 13 Dec 2026, unchanged on 14 Dec).

## Making the history update itself (one step for the owner)
The bot's GitHub token has no "workflow" scope, so it cannot add files under .github/workflows. To turn on the free daily refresh:
1. In GitHub, open the repo > Add file > Create new file.
2. Name it .github/workflows/refresh-register.yml and paste docs/github-actions/refresh-register.yml.
3. Commit. Optionally run it once from the Actions tab (Run workflow).

Manual run any time: pnpm register:refresh, then commit packages/content/src/data.

## X post drafts
Each refresh with changes writes an English draft (max 280 characters, link counted as 23) and a share image URL (/og) into changelog.json. They are listed on /x-drafts (noindex). Nothing is posted anywhere: no X or Buffer account and no API key is connected.

## Alerts
- RSS/Atom: /feed.xml?lang=en|nl|fr|de. Free, no account.
- Calendar: /calendar.ics?lang=..&id=.. (sourced key dates only).
- Email: built but OFF. To enable, create a Resend account and audience, then set RESEND_API_KEY, RESEND_AUDIENCE_ID and NEXT_PUBLIC_EMAIL_ALERTS=1 in Vercel. /api/alerts returns 501 until then. Sending the digest itself is a later step.
- Push: skipped. Storing push tokens needs a database service, and Expo Go on Android has no remote push since SDK 53. The app shows a "new since last visit" badge instead.
