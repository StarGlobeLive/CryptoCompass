# CryptoCompass design research (round 5)

Goal: Wim wants it to feel like a top-tier product: professional, high-end, clear, no boxes around everything, iPhone-level intuitiveness, a globe that opens on Europe. The content is good. This round changes the presentation only.

## What we studied (December 2026)

| Product | What it does well | What we take |
|---|---|---|
| **GitHub homepage globe** (github.blog, "How we built the GitHub globe") | The globe *is* the hero. No textures: a dark sphere, about 12k dots for land, a halo shader on the back of the sphere, lights from four sides. It opens over the visitor's own region. | Globe as the hero object, dot-matrix land, a soft halo, opening on the visitor's region (Europe). |
| **Stripe globe** (stripe.com/blog/globe) | Three layers: a semi-transparent ocean sphere, evenly spaced dots (same spacing from pole to pole) that define continents with no borders, and an accent layer on top. | The same spacing rule (dots per latitude ring follow its circumference). Uncovered land is dots, scored jurisdictions are solid colour, so data stands out from the background. |
| **Linear** (linear.app) | Near-black canvas, big but light headline weight (about 600), white-to-grey text gradient, one announcement pill above the headline, the real product right under the hero, 1px hairlines and no heavy cards. | A 600-weight Inter Tight display face with tight tracking, a gradient headline, a live BTC pill as the announcement, the product (globe) straight under the hero, hairlines only. |
| **Strike / River / Kraken** | Bitcoin brands: black, one accent colour, very large centred headline, a short claim, one primary pill CTA plus one ghost CTA, trust facts in a small row (Kraken: "MiCA · MiFID II · Since 2011"). | Centred hero, one orange CTA plus a ghost CTA, figures as a quiet row of facts (CASPs, flagged, terms, jurisdictions). |
| **Apple product pages** (apple.com) | Two-tone section titles (a white claim followed by a grey explanation in one sentence), lots of black space, content fades up on scroll, no frames. | Two-tone section headings, generous vertical rhythm (120–160px between sections on desktop), fade-up on scroll. |
| **Apple Stocks / Weather (iOS)** | Lists, not cards: name and subtitle on the left, a big number on the right in a coloured rounded pill. Hairline separators. Large titles. | The ranking becomes Stocks rows with a score pill. |
| **Apple Maps** | A floating place card over the map; on iPhone a sheet that slides up with a grabber and can be dragged down. | A glass place card over the globe on desktop, a draggable sheet on phones (kept from round 4, restyled). |
| **Apple Fitness / Watch** | Full rings with round caps on black, with the value in the middle. | Score rings for regions and countries (full ring, round caps, soft glow in the score colour). |
| **Revolut / Robinhood** | One very large number at the top of a screen, everything else small and quiet. | The live BTC price as one big number, with the sats toggle beside it. |
| **iOS tab bar** | Translucent blurred bar, SF-style line icons with labels, haptic tick on change. | Expo tab bar with blur, Ionicons outline/filled pairs, haptics. |
| **Coinbase, Phantom, CoinGecko, Mempool.space** | Coinbase and Revolut showed bot checks to our fetcher. Phantom: one big rounded hero surface. CoinGecko and Mempool are data-dense and boxy, which is the opposite of what Wim asked for. | Phantom's rounded floating surfaces are used only for floating layers (search, place card, sheet). We avoid the boxed dashboard look. |

Not reachable from the box this round: strategy.com and river.com (both returned a bot check or access denied to headless Chrome), coinbase.com and revolut.com (security checks). Their public design is known well enough: Strategy and River are black and orange or black and white with large type, matching the Strike/Kraken pattern above.

## Design system

- **Colour.** Canvas `#000`. Ink `#F5F5F7`, secondary `#A1A1AA`, tertiary `#6E6E73`, hairline `rgba(255,255,255,0.08)`. Brand `#F7931A` is used only for the CTA, the brand mark, the live price symbol and the globe's halo. The content scale stays as it was: amber, then teal, then green for scores, blue for regulation topics, plus the confidence colours.
- **Type.** Inter Tight 600 for display text (tracking -0.045em at 64px and up), Inter 400/500/600 for text, JetBrains Mono only for numbers in data rows. Scale: 13 / 15 / 17 / 21 / 28 / 40 / 56 / 88 px.
- **Spacing.** A 4px base. Sections are 128px apart on desktop and 72px on phones. Content is 1200px wide at most, and the globe runs full width.
- **Surfaces.** No boxes for content. Glass surfaces (blur 24px, a 0.5px inner border) are only for floating layers: search, place card, sheets and the header.
- **Motion.** One spring curve, `cubic-bezier(0.2,0.8,0.2,1)`, 280–600ms. Sections fade up 16px on scroll. The globe flies from the Atlantic to Europe on load, glides with inertia after a drag, and flies to a country when you pick it. Everything honours reduced-motion settings.

## Globe

- Canvas 2D on the web (one draw per frame, no DOM nodes per country) and a single dot path plus country paths in react-native-svg on mobile.
- Layers, back to front: outer halo (an orange-to-transparent radial glow), an ocean sphere with a lit upper-left and a dark limb, a faint graticule, land dots that fade towards the edge, scored jurisdictions in solid score colours, the selection outline with a glow, pins for tiny jurisdictions (24px touch radius), and a label.
- It opens on Europe. Search, the Europe/World buttons, zoom, and one-tap chips for small countries stay.

## What stays exactly as it was
All content, data, sources, disclaimers, the 4 languages, routes, `?c=XX` deep links and the Expo routes.
