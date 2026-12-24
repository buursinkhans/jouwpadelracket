import { CONTACT_EMAIL, SITE_NAME } from '@/lib/site';

export type PrivacySection = { heading: string; paragraphs: string[] };

/**
 * Public privacy statement. Every statement must match what the site actually does: update this file together with
 * any change to analytics, forms, hosting, shop links or embedded third-party content. Draft until the owner approves.
 */
export const PRIVACY = {
  title: 'Privacyverklaring',
  metaDescription: 'Welke gegevens jouwpadelracket.nl verwerkt: de racketwijzer, cookieloze statistieken en hosting.',
  version: '1.0',
  updatedAt: '2026-12-24',
  intro: `${SITE_NAME} gebruikt zo weinig persoonsgegevens als mogelijk. Je hoeft geen naam of e-mailadres op te geven, er is geen account en geen formulier om contactgegevens achter te laten, we plaatsen geen cookies en we gebruiken statistieken zonder cookies of bezoekersprofielen.`,
  sections: [
    {
      heading: 'Wie is verantwoordelijk?',
      paragraphs: [
        `${SITE_NAME} is verantwoordelijk voor de verwerking van persoonsgegevens zoals beschreven in deze verklaring. Voor vragen over privacy of om je rechten uit te oefenen, mail je naar ${CONTACT_EMAIL}.`,
      ],
    },
    {
      heading: 'De racketwijzer',
      paragraphs: [
        'De racketwijzer vraagt je niveau, speelstijl en eventueel een maximaal budget. Die antwoorden staan in het webadres van je advies en gaan naar onze server om het advies te berekenen. We slaan ze daar niet op en koppelen ze niet aan jou. Netlify kan het webadres wel in zijn serverlogboeken bewaren.',
        'Voordat een webadres in onze statistieken komt, halen we de antwoorden eruit. We tellen wel dat de racketwijzer is gestart en afgerond en hoeveel rackets je kreeg.',
      ],
    },
    {
      heading: 'Statistieken (PostHog)',
      paragraphs: [
        'Om te zien hoe de site wordt gebruikt, gebruiken we PostHog met opslag in de Europese Unie. PostHog telt anoniem welke pagina’s worden bekeken, op welke knoppen en links wordt geklikt en hoe ver pagina’s worden gelezen. We gebruiken PostHog zonder cookies en zonder lokale opslag in je browser, we maken geen opnames van bezoeken en we koppelen niets aan jou als persoon. Wat je in formulieren typt, wordt niet vastgelegd. De metingen gaan via ons eigen domein.',
        'We doen dit op basis van ons gerechtvaardigd belang om de site te verbeteren.',
      ],
    },
    {
      heading: 'Hosting',
      paragraphs: [
        'De site wordt gehost door Netlify. Om de site te tonen en te beveiligen, verwerkt Netlify technische gegevens zoals je IP-adres en browsertype in serverlogbestanden. Dat is nodig voor de werking van de site (gerechtvaardigd belang). Netlify is gevestigd in de Verenigde Staten; voor doorgifte buiten de Europese Economische Ruimte gelden de waarborgen uit de verwerkersvoorwaarden van Netlify.',
      ],
    },
    {
      heading: 'Links naar andere websites',
      paragraphs: [
        'Op racketpagina’s en in artikelen staan links naar de productpagina’s van merken, als bron. Als je doorklikt, verlaat je onze site en gelden de regels van die website. Er zijn nu nog geen links naar partnerwinkels. Zodra die er zijn, vullen we deze verklaring aan met wat er bij een klik gebeurt.',
      ],
    },
    {
      heading: 'Jouw rechten',
      paragraphs: [
        `Je kunt vragen om inzage, correctie of verwijdering van je gegevens, bezwaar maken tegen de verwerking of om beperking vragen. Stuur je verzoek naar ${CONTACT_EMAIL}; we reageren binnen een maand. Ben je het niet eens met hoe we met je gegevens omgaan, dan kun je een klacht indienen bij de Autoriteit Persoonsgegevens.`,
      ],
    },
    {
      heading: 'Wijzigingen',
      paragraphs: ['Als we de manier waarop we gegevens verwerken veranderen, passen we deze verklaring aan. Bovenaan staat de datum van de laatste wijziging.'],
    },
  ] satisfies PrivacySection[],
};
