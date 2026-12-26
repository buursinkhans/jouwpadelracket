import Link from 'next/link';
import { RULE_SET_VERSION } from '@/advice-engine/ruleSetVersion';
import { PageHeader } from '@/components/PageHeader';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Zo werkt ons racketadvies',
  description: 'Welke regels de racketwijzer gebruikt, waar de gegevens vandaan komen en hoe de site geld verdient.',
  path: '/zo-werkt-ons-advies',
});

// Mirrors src/advice-engine/engine.ts; update both together.
const SECTIONS = [
  {
    heading: 'Wat meteen afvalt',
    points: [
      'Een racket boven je budget, als we de richtprijs kennen.',
      'Een diamantvorm als je aangeeft dat je begint.',
      'Een racket dat niet meer leverbaar is.',
    ],
  },
  {
    heading: 'Wat de volgorde bepaalt',
    points: [
      'Controle past bij een ronde vorm en een lage balans. Een middenbalans telt voor een deel.',
      'Allround past bij een druppelvorm en een middenbalans.',
      'Kracht past bij een diamantvorm en een hoge balans.',
      'Voor beginners weegt een ronde vorm het zwaarst, en telt een gewicht tot 365 gram mee.',
      'Bij een gelijke score staat de lagere richtprijs eerst.',
    ],
  },
  {
    heading: 'Wanneer we niets aanraden',
    points: [
      'Elk advies heeft minstens twee redenen, waarvan één over jou of je speelstijl.',
      'Wat onbekend is, telt nooit mee als voordeel.',
      'Is er niets te onderbouwen, dan zeggen we dat. We versoepelen geen voorwaarden.',
    ],
  },
  {
    heading: 'Bronnen en verdienmodel',
    points: [
      'Elke eigenschap heeft een bron en datum, meestal de site van het merk. We testen de rackets niet zelf.',
      'De site verkoopt niets. Voor een aankoop via een partnerlink krijgt de site een vergoeding.',
      'De vergoeding en de winkel tellen niet mee in het advies.',
    ],
  },
];

export default function MethodPage() {
  return (
    <>
      <PageHeader eyebrow="Methode" title="Zo werkt ons advies">
        <p>De racketwijzer vergelijkt je niveau, speelstijl en budget met de vorm, balans, het gewicht en de richtprijs van elk racket. Vaste regels, zonder verborgen voorkeur.</p>
      </PageHeader>
      <div className="mx-auto max-w-prose px-4">
        {SECTIONS.map((s) => (
          <section key={s.heading} className="mt-8">
            <h2 className="text-2xl">{s.heading}</h2>
            <ul className="mt-3 list-disc space-y-1 pl-5">
              {s.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </section>
        ))}
        <p className="mt-6 text-sm text-lijngrijs">Versie van de regels: {RULE_SET_VERSION}.</p>
        <p className="mt-4">
          <Link href="/racketwijzer" className="btn bg-bal hover:bg-bal-donker">Doe de racketwijzer</Link>
        </p>
      </div>
    </>
  );
}
