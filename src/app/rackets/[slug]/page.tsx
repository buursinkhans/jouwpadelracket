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

type AnyProp = Racket['shape'] | Racket['balance'] | Racket['modelYear'] | Racket['weightG'] | Racket['listPriceEur'];

function Row({ label, prop, format }: { label: string; prop: AnyProp; format: (v: never) => string }) {
  return (
    <tr>
      <th className="py-1 pr-4 text-left font-medium">{label}</th>
      <td className="pr-4">{prop.status === 'confirmed' ? format(prop.value as never) : 'Onbekend'}</td>
      <td className="text-slate-600">
        {prop.status === 'confirmed' && (
          <a className="underline" href={prop.source.url} rel="nofollow noopener" target="_blank">
            Bron: merksite, {prop.source.lastVerifiedAt}
          </a>
        )}
      </td>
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
          <Row label="Gewicht" prop={racket.weightG} format={(v: { min: number; max: number }) => (v.min === v.max ? `${v.min} g` : `${v.min} tot ${v.max} g`)} />
          <Row label="Richtprijs (adviesprijs)" prop={racket.listPriceEur} format={(v: number) => `€${v.toFixed(2).replace('.', ',')}`} />
        </tbody>
      </table>
      <p className="mt-4 text-sm text-slate-600">
        Elke eigenschap is bevestigd met een bron of staat als onbekend. Waar te koop volgt zodra de partnerwinkels voor deze site zijn goedgekeurd.
      </p>
    </>
  );
}
