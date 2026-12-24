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
const HEAD_EXTREME_PRO = { label: 'HEAD Extreme Pro 2026, productpagina van het merk', url: 'https://www.head.com/nl_NL/product/extreme-pro-2026-223126' };
const ADIDAS_ARROW = { label: 'adidas Arrow Hit 2027, productpagina van het merk', url: 'https://allforpadel.com/en/padel-rackets/7866-padel-racket-adidas-arrow-hit-2027-8435739409893.html' };

const FIP_RULES = { label: 'Internationale Padelfederatie (FIP), Rules of Padel, geldig vanaf 1 januari 2026', url: 'https://www.padelfip.com/wp-content/uploads/2025/12/FIP_Rules-of-Padel.pdf' };
const NOX_AT10 = { label: 'NOX AT10 Genius 18K Alum 2026, productpagina van het merk', url: 'https://noxsport.com/en/products/pala-at10-genius-18k-alum-2026-by-agustin-tapia' };
const HEAD_TEAM = { label: 'HEAD Radical Team 2026, productpagina van het merk', url: 'https://www.head.com/nl_NL/product/radical-team-2026-222056' };
const ADIDAS_METALBONE = { label: 'adidas Metalbone 2027, productpagina van het merk', url: 'https://www.adidas.nl/metalbone-2027-racket/KN0896.html' };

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
  {
    slug: 'wat-kost-een-padelracket',
    title: 'Wat kost een padelracket?',
    description: 'Adviesprijzen van padelrackets in onze catalogus, van instapmodel tot topmodel, en waar je op let.',
    published: '2026-12-24',
    updated: '2026-12-24',
    intro:
      'In onze catalogus lopen de adviesprijzen van ongeveer 65 euro tot 400 euro. Voor een eerste racket hoef je niet bovenin te zoeken. Wat je nodig hebt hangt vooral af van hoe vaak je speelt en hoe goed je de bal al raakt. In de winkel kan de prijs anders zijn dan de adviesprijs.',
    sections: [
      { heading: 'Instap', paragraphs: ['De goedkoopste rackets in onze catalogus zijn de X-Hero en X-Zero van NOX, met een adviesprijs van 64,99 euro. Ze hebben een ronde vorm.'] },
      { heading: 'Daartussen', paragraphs: ['Tussen ongeveer 125 en 300 euro vind je onder meer de Equation van NOX, de Radical van HEAD en een aantal Metalbone-varianten van adidas. Hier verschillen vorm en balans duidelijk, dus kijk eerst wat bij je speelstijl past.'] },
      { heading: 'Topmodellen', paragraphs: ['De modellen die merken rond hun profspelers zetten, hebben vaak een adviesprijs tussen 340 en 400 euro. Een hogere prijs zegt niet dat een racket bij jou past.'] },
    ],
    sources: [NOX_X_HERO, HEAD_TEAM, NOX_AT10, ADIDAS_METALBONE],
  },
  {
    slug: 'regels-padelracket',
    title: 'Aan welke regels moet een padelracket voldoen?',
    description: 'Maximale maten, gaten en het verplichte polskoord volgens de spelregels van de internationale padelfederatie.',
    published: '2026-12-24',
    updated: '2026-12-24',
    intro:
      'Een padelracket mag volgens de spelregels van de FIP hooguit 45,5 centimeter lang, 26 centimeter breed en 38 millimeter dik zijn. Het slagvlak heeft ronde gaten en aan het handvat zit een polskoord dat je verplicht om je pols draagt. Snaren heeft een padelracket niet.',
    sections: [
      { heading: 'Maten', paragraphs: ['De lengte van 45,5 centimeter is inclusief handvat. Het handvat zelf is hooguit 20 centimeter lang. Bij het meten van de dikte geldt een marge van 2,5 procent.'] },
      { heading: 'Gaten en oppervlak', paragraphs: ['In het midden van het blad zijn de gaten rond, met een doorsnede van 9 tot 13 millimeter. Aan de rand mogen ze groter zijn of een andere vorm hebben. Het slagvlak is vlak en mag glad of ruw zijn.'] },
      { heading: 'Polskoord', paragraphs: ['Het koord is niet rekbaar en hooguit 35 centimeter lang. Controleer voor het spelen of het nog heel is en goed vastzit.'] },
    ],
    sources: [FIP_RULES],
  },
];

export function getArticle(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}
