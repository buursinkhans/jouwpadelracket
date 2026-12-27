# jouwpadelracket.nl

Keuzehulp voor padelrackets, gebouwd op dezelfde opzet als jouwhockeystick.nl. Zie `CLAUDE.md` voor de productregels.

## Status
28 rackets (HEAD, adidas, NOX) met bron en datum. Racketwijzer (niveau, speelstijl, budget), rackets-overzicht en racketpagina, adviesengine met redenen, analytics
en beveiligingscontrole. Er is nog geen partnerwinkel actief.

## Nog te doen
1. Netlify-site koppelen aan deze repo en `jouwpadelracket.nl` instellen.
2. PostHog: eigen project (EU) en `NEXT_PUBLIC_POSTHOG_KEY` in Netlify.
3. Partnerprogramma's voor dit domein aanvragen; daarna de winkels activeren.
4. Catalogus verbreden met meer merken, prijsblok "Waar te koop" toevoegen.
5. Colofon en meer kennisartikelen. Privacytekst staat als concept op /privacy. Geen interesseformulier bij de start.
6. Wekelijkse beveiligingscontrole aanzetten in `.github/workflows/security.yml` zodra de site live is.

## Productfeeds en "Waar te koop"
1. Meld de site aan bij het netwerk en wacht op goedkeuring per winkel.
2. Download de feed buiten de repository (de feed-URL bevat accountgegevens) en draai
   `npm run feed:import -- <daka|passasports|plutosport> <bestand>`. Controleer de regels met "check".
3. Voeg `--write` toe om `src/catalog/offers.json` bij te werken.
4. Zet pas daarna `approvedForThisSite` op `true` in `src/lib/retailers.ts`, en werk eerst de privacyverklaring bij.

Een racket wordt alleen gekoppeld op dezelfde barcode of artikelcode van het merk, of bij hetzelfde merk en precies
dezelfde modelnaam met modeljaar. De Daisycon- en TradeTracker-parser zijn op 28-12-2026 getest op echte feeds van
Daka en PassaHockey; de Awin-parser nog niet. De PassaHockey-feed bevat geen padel.
