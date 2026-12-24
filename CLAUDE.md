# CLAUDE.md — jouwpadelracket.nl

## Product
Nederlandse, mobiele-first website die padellers helpt een passende padelracket te kiezen. Zelfde opzet als jouwhockeystick.nl
(repository `buursinkhans/jouwhockeystick`), met eigen catalogus, adviesregels en domein. Kernwaarden: helder, eerlijk, verifieerbaar.

## Scope (validatie-MVP)
- Geen interesseformulier bij de start (besluit eigenaar 2026-12-24). Werk `src/content/privacy.ts` bij als analytics, formulieren, winkellinks of hosting veranderen.
- Geen checkout, winkelmand of betaling. De site verwijst door naar partnerwinkels; de winkel is de verkoper.
- Winkels staan in `src/lib/retailers.ts`. Een winkel krijgt pas een knop als het programma voor **deze** site is goedgekeurd
  (`approvedForThisSite`) en de koppeling zeker is. Nooit fictieve trackingparameters.
- Analytics: PostHog, eigen project (env `NEXT_PUBLIC_POSTHOG_KEY`); events `quiz_start`, `quiz_complete`, `interest_submit`,
  `retailer_click` (`src/lib/analytics/events.ts`). Voeg ze toe bij elke relevante wijziging.
- Armklachten of andere gezondheidsvragen blijven in de browser: niet naar server, analytics of deellink. Nog niet gebouwd.

## Regels
- TypeScript strict, geen `any`. Zod voor catalogus; importeer eerst `@/lib/zodSetup`.
- Elke eigenschap is bevestigd (met bron en `lastVerifiedAt`) of onbekend. Onbekend verhoogt nooit een match.
- Bronnen: merksite, dan winkel (`partner-shop`), dan redactie. Een racket zonder bron komt niet in de catalogus.
- Prijs = richtprijs met bron en datum: de adviesprijs van het merk, nooit een actieprijs. Geen kortingsclaims, geen "beste racket", geen prestatiegaranties.
- Adviesengine verklaarbaar: minimaal 2 zichtbare redenen; versie in `src/advice-engine/ruleSetVersion.ts`.
- Vergoedingen spelen geen rol in de score.
- Schrijfstijl: helder Nederlands, geen gedachtestreepjes in lopende tekst, geen uitroeptekens. Code en comments Engels.
- Geen secrets in code, logs of Git. Deze repo is openbaar.
- Geen wijziging aan privacytekst, DNS, productieconfiguratie of deploy zonder expliciete opdracht van de eigenaar.
- Agents mergen nooit zelf.

## Vóór afronden
`npm run lint`, `npx next typegen && npm run typecheck`, `npm test`, en `npm run build` bij routes of dependencies.
