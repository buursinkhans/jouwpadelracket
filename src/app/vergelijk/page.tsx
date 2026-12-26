import Link from 'next/link';
import { getRacket, RACKETS } from '@/catalog/rackets';
import type { Racket } from '@/catalog/schema';
import { PageHeader } from '@/components/PageHeader';
import { RacketShape } from '@/components/RacketShape';
import { formatEur } from '@/lib/format';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Padelrackets naast elkaar vergelijken',
  description: 'Zet twee of drie padelrackets naast elkaar op vorm, balans, gewicht en richtprijs.',
  path: '/vergelijk',
});

const SLOTS = ['a', 'b', 'c'] as const;

const ROWS: { label: string; value: (r: Racket) => string | null }[] = [
  { label: 'Richtprijs', value: (r) => (r.listPriceEur.status === 'confirmed' ? formatEur(r.listPriceEur.value) : null) },
  { label: 'Vorm', value: (r) => (r.shape.status === 'confirmed' ? r.shape.value : null) },
  { label: 'Balans', value: (r) => (r.balance.status === 'confirmed' ? r.balance.value : null) },
  {
    label: 'Gewicht',
    value: (r) => {
      if (r.weightG.status !== 'confirmed') return null;
      const { min, max } = r.weightG.value;
      return min === max ? `${min} g` : `${min} tot ${max} g`;
    },
  },
  { label: 'Modeljaar', value: (r) => (r.modelYear.status === 'confirmed' ? String(r.modelYear.value) : null) },
];

export default async function ComparePage({ searchParams }: PageProps<'/vergelijk'>) {
  const params = await searchParams;
  const picked = SLOTS.map((slot) => {
    const value = params[slot];
    return typeof value === 'string' ? value : '';
  });
  const rackets = [...new Set(picked)].map(getRacket).filter((r): r is Racket => r !== undefined);
  const sorted = [...RACKETS].sort((x, y) => `${x.brand} ${x.name}`.localeCompare(`${y.brand} ${y.name}`));
  return (
    <>
      <PageHeader eyebrow="Vergelijken" title="Rackets naast elkaar">
        <p>Kies twee of drie rackets.</p>
      </PageHeader>
      <div className="wrap mt-4">
        <form method="get" action="/vergelijk#uitslag" className="card grid gap-3 p-5 sm:grid-cols-3">
          {SLOTS.map((slot, i) => (
            <label key={slot} className="grid gap-1 text-sm font-semibold">
              Racket {i + 1}
              <select name={slot} defaultValue={picked[i]} className="min-h-12 w-full rounded-2xl border border-rand bg-white px-3 font-normal">
                <option value="">Kies een racket</option>
                {sorted.map((r) => (
                  <option key={r.slug} value={r.slug}>{r.brand} {r.name}</option>
                ))}
              </select>
            </label>
          ))}
          <button className="btn cursor-pointer bg-bal hover:bg-bal-donker sm:col-span-3">Vergelijk</button>
        </form>
      </div>
      <div id="uitslag" className="wrap mt-8">
        {rackets.length === 1 && <p>Kies nog een racket om te vergelijken.</p>}
        {rackets.length >= 2 && (
          <div className="card break-words p-1">
            <table className="w-full table-fixed text-xs sm:text-sm">
              <thead>
                <tr>
                  <th className="w-[4.75rem] p-1.5 sm:w-28"><span className="sr-only">Eigenschap</span></th>
                  {rackets.map((r) => (
                    <th key={r.slug} scope="col" className="p-1.5 text-left align-bottom">
                      <RacketShape shape={r.shape.status === 'confirmed' ? r.shape.value : null} className="h-20 w-auto" />
                      <Link href={`/rackets/${r.slug}`} className="mt-2 block underline">{r.brand} {r.name}</Link>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ROWS.map((row) => (
                  <tr key={row.label} className="border-t border-rand">
                    <th scope="row" className="p-1.5 text-left font-normal text-lijngrijs">{row.label}</th>
                    {rackets.map((r) => (
                      <td key={r.slug} className="p-1.5 font-semibold">{row.value(r) ?? 'Onbekend'}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <p className="mt-4 text-sm text-lijngrijs">De richtprijs is de adviesprijs van het merk. Bronnen en datums staan op de pagina van elk racket.</p>
      </div>
    </>
  );
}
