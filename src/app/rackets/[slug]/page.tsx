import { notFound } from 'next/navigation';
import { getRacket, RACKETS } from '@/catalog/rackets';
import type { Racket } from '@/catalog/schema';
import { pageMetadata } from '@/lib/site';

export const dynamicParams = false;

export function generateStaticParams() {
  return RACKETS.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: PageProps<'/rackets/[slug]'>) {
  const { slug } = await params;
  const racket = getRacket(slug);
  if (!racket) return {};
  return pageMetadata({
    title: `${racket.brand} ${racket.name}`,
    description: `Specificaties van de ${racket.brand} ${racket.name}, met bron en datum per eigenschap.`,
    path: `/rackets/${racket.slug}`,
  });
}

function Row({ label, prop, format }: { label: string; prop: Racket['shape'] | Racket['balance'] | Racket['modelYear'] | Racket['listPriceEur']; format: (v: never) => string }) {
  return (
    <tr>
      <th className="py-1 pr-4 text-left font-medium">{label}</th>
      <td>{prop.status === 'confirmed' ? format(prop.value as never) : 'Onbekend'}</td>
    </tr>
  );
}

export default async function RacketPage({ params }: PageProps<'/rackets/[slug]'>) {
  const { slug } = await params;
  const racket = getRacket(slug);
  if (!racket) notFound();
  return (
    <>
      <h1 className="text-2xl font-bold">{racket.brand} {racket.name}</h1>
      <table className="mt-4 text-sm">
        <tbody>
          <Row label="Modeljaar" prop={racket.modelYear} format={(v: number) => String(v)} />
          <Row label="Vorm" prop={racket.shape} format={(v: string) => v} />
          <Row label="Balans" prop={racket.balance} format={(v: string) => v} />
          <Row label="Richtprijs" prop={racket.listPriceEur} format={(v: number) => `€${v}`} />
        </tbody>
      </table>
      <p className="mt-4 text-sm text-slate-600">
        Elke eigenschap is bevestigd met een bron of staat als onbekend. Waar te koop volgt zodra de partnerwinkels voor deze site zijn goedgekeurd.
      </p>
    </>
  );
}
