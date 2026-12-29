import { PageHeader } from '@/components/PageHeader';
import { RacketCard } from '@/components/RacketCard';
import { RACKETS } from '@/catalog/rackets';
import { SHAPES, type Racket } from '@/catalog/schema';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Padelrackets vergelijken',
  description: 'Padelrackets met vorm, balans, gewicht en richtprijs, steeds met bron en datum.',
  path: '/rackets',
});

const TITLES = {
  rond: 'Ronde rackets',
  druppel: 'Druppelvormige rackets',
  diamant: 'Diamantvormige rackets',
  overig: 'Andere of niet opgegeven vorm',
} as const;
const price = (r: Racket) => (r.listPriceEur.status === 'confirmed' ? r.listPriceEur.value : Number.MAX_SAFE_INTEGER);

export default function RacketsPage() {
  const groups = [...SHAPES, 'overig' as const].map((shape) => ({
    shape,
    rackets: RACKETS.filter((r) => (r.shape.status === 'confirmed' ? r.shape.value : 'overig') === shape).sort((a, b) => price(a) - price(b)),
  })).filter((g) => g.rackets.length > 0);
  return (
    <>
      <PageHeader eyebrow="Catalogus" title="Padelrackets vergelijken">
        <p>{RACKETS.length} rackets, per vorm van laag naar hoog op richtprijs. Dat is de adviesprijs van het merk.</p>
      </PageHeader>
      <nav className="wrap mt-2 flex flex-wrap gap-2" aria-label="Kies een vorm">
        {groups.map((g) => (
          <a key={g.shape} href={`#${g.shape}`} className="rounded-full border border-rand px-4 py-2 text-sm font-semibold capitalize">
            {g.shape} ({g.rackets.length})
          </a>
        ))}
      </nav>
      {groups.map((g) => (
        <section key={g.shape} id={g.shape} className="wrap mt-10">
          <h2 className="text-2xl">{TITLES[g.shape]}</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {g.rackets.map((r) => (
              <li key={r.slug}><RacketCard racket={r} /></li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
