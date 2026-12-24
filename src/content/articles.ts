/**
 * Knowledge articles. Editorial explanation (no own tests yet), with the date and the pages the examples come from.
 * The first paragraph answers the main question (CLAUDE.md, GEO/SEO). No absolute performance claims.
 */
export type Article = {
  slug: string;
  title: string;
  description: string;
  published: string;
  updated: string;
  intro: string;
  sections: { heading: string; paragraphs: string[] }[];
  sources: { label: string; url: string }[];
};

const NOX_X_HERO = { label: 'NOX X-Hero White, productpagina van het merk', url: 'https://noxsport.com/en/products/pala-x-hero-white' };
const HEAD_EXTREME_PRO = { label: 'HEAD Extreme Pro 2026, productpagina van het merk', url: 'https://www.head.com/en_SK/product/extreme-pro-2026-223126' };
const ADIDAS_ARROW = { label: 'adidas Arrow Hit 2027, productpagina van het merk', url: 'https://allforpadel.com/en/padel-rackets/7866-padel-racket-adidas-arrow-hit-2027-8435739409893.html' };

export const ARTICLES: readonly Article[] = [
  {
    slug: 'rond-druppel-of-diamant',
    title: 'Rond, druppel of diamant: welke vorm padelracket past bij je?',
    description: 'Wat de vorm van een padelracket meestal betekent voor controle en kracht, en wanneer welke vorm past.',
    published: '2026-12-24',
    updated: '2026-12-24',
    intro:
      'Een rond racket is meestal de logische keuze als je controle en gemak zoekt, een diamantvorm als je al goed raakt en vooral kracht wilt, en een druppelvorm zit daar tussenin. Vorm is een richting en geen garantie: balans, gewicht en de gebruikte materialen tellen ook mee.',
    sections: [
      { heading: 'Rond', paragraphs: ['Bij een ronde vorm ligt het gewicht vaak dichter bij je hand en is het raakvlak voor mishits vergevingsgezinder. Merken zetten rackets voor beginners dan ook vaak rond neer.'] },
      { heading: 'Druppel', paragraphs: ['De druppelvorm is een middenweg. Je hebt iets meer kracht dan met een rond racket en houdt redelijk veel controle. Veel allroundspelers beginnen hier met vergelijken.'] },
      { heading: 'Diamant', paragraphs: ['Bij een diamantvorm ligt het gewicht vaak hoger in het blad. Dat kan meer kracht geven in je smash, maar vraagt een goede timing. Voor beginners raden we die vorm niet aan.'] },
    ],
    sources: [NOX_X_HERO, HEAD_EXTREME_PRO, ADIDAS_ARROW],
  },
  {
    slug: 'eerste-padelracket-beginner',
    title: 'Eerste padelracket kiezen: waar let je op als beginner?',
    description: 'Vorm, gewicht en budget voor je eerste padelracket, zonder jargon.',
    published: '2026-12-24',
    updated: '2026-12-24',
    intro:
      'Kies als beginner een racket met een ronde vorm, een gewicht dat prettig vasthoudt (vaak rond de 350 tot 365 gram) en een prijs die past bij hoe vaak je speelt. Een duur wedstrijdracket is meestal niet nodig. Ga bij twijfel in de winkel voelen hoe het racket in je hand ligt.',
    sections: [
      { heading: 'Gewicht en grip', paragraphs: ['Een lichter racket kan makkelijker te sturen zijn, zeker als je nog werkt aan je techniek. Heb je klachten aan arm of elleboog, vraag dan advies aan een arts of fysiotherapeut.'] },
      { heading: 'Budget', paragraphs: ['Er zijn instaprackets onder de 70 euro in de merkshop van NOX. Speel je wekelijks en merk je dat je toe bent aan meer, kijk dan verder.'] },
    ],
    sources: [NOX_X_HERO],
  },
  {
    slug: 'balans-en-gewicht-padelracket',
    title: 'Balans en gewicht van een padelracket uitgelegd',
    description: 'Wat lage, midden en hoge balans betekenen en waarom het opgegeven gewicht een bandbreedte is.',
    published: '2026-12-24',
    updated: '2026-12-24',
    intro:
      'Balans zegt waar het gewicht in het racket zit. Een lage balans ligt dichter bij je hand en speelt meestal wendbaarder, een hoge balans ligt richting de kop en kan meer kracht geven. Merken geven gewicht vaak als bandbreedte op, omdat elk exemplaar iets verschilt.',
    sections: [
      { heading: 'Waarom balans soms onbekend is', paragraphs: ['Niet elk merk vermeldt een balans, en sommige rackets hebben verstelbare gewichtjes. Dan tonen we de balans als onbekend en telt hij niet mee in het advies.'] },
      { heading: 'Gewichtjes', paragraphs: ['Sommige modellen hebben een systeem met losse gewichtjes, waarmee je gewicht en balans kunt aanpassen. Het opgegeven basisgewicht is dan exclusief die gewichtjes.'] },
    ],
    sources: [HEAD_EXTREME_PRO, ADIDAS_ARROW],
  },
];

export function getArticle(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}
