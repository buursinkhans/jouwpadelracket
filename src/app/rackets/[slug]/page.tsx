import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getRacket, RACKETS } from '@/catalog/rackets';
import type { Source } from '@/catalog/schema';
import { RacketShape } from '@/components/RacketShape';
import { WhereToBuy } from '@/components/WhereToBuy';
import { formatDate, formatEur } from '@/lib/format';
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

function Row({ label, value, source }: { label: string; value: string | null; source?: Source }) {
  return (
    <div className="border-b border-rand py-3 last:border-0">
      <dt className="text-sm text-lijngrijs">{label}</dt>
      <dd className="font-semibold">{value ?? 'Onbekend'}</dd>
      {source && (
        <dd className="text-xs">
          <a className="text-lijngrijs underline" href={source.url} rel="nofollow noopener" target="_blank">
            Bron: merksite, {formatDate(source.lastVerifiedAt)}
          </a>
        </dd>
      )}
    </div>
  );
}

export default async function RacketPage({ params }: PageProps<'/rackets/[slug]'>) {
  const { slug } = await params;
  const racket = getRacket(slug);
  if (!racket) notFound();
  const { modelYear, shape, balance, weightG, listPriceEur } = racket;
  const weight = weightG.status === 'confirmed' ? weightG.value : null;
  return (
    <div className="wrap pt-6">
      <nav aria-label="Kruimelpad" className="text-sm text-lijngrijs">
        <Link href="/">Home</Link> › <Link href="/rackets">Rackets</Link>
      </nav>
      <p className="mt-4 text-sm font-semibold uppercase tracking-wide text-lijngrijs">{racket.brand}</p>
      <h1 className="text-4xl">{racket.name}</h1>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <figure className="card bg-mist p-6">
          <RacketShape shape={shape.status === 'confirmed' ? shape.value : null} className="mx-auto h-52 w-auto" />
          <figcaption className="mt-2 text-center text-xs text-lijngrijs">Schematische tekening van de vorm, geen productfoto</figcaption>
        </figure>
        <dl className="card px-5 py-2">
          <Row label="Richtprijs (adviesprijs)" value={listPriceEur.status === 'confirmed' ? formatEur(listPriceEur.value) : null} source={listPriceEur.status === 'confirmed' ? listPriceEur.source : undefined} />
          <Row label="Vorm" value={shape.status === 'confirmed' ? shape.value : null} source={shape.status === 'confirmed' ? shape.source : undefined} />
          <Row label="Balans" value={balance.status === 'confirmed' ? balance.value : null} source={balance.status === 'confirmed' ? balance.source : undefined} />
          <Row label="Gewicht" value={weight ? (weight.min === weight.max ? `${weight.min} g` : `${weight.min} tot ${weight.max} g`) : null} source={weightG.status === 'confirmed' ? weightG.source : undefined} />
          <Row label="Modeljaar" value={modelYear.status === 'confirmed' ? String(modelYear.value) : null} source={modelYear.status === 'confirmed' ? modelYear.source : undefined} />
        </dl>
      </div>
      <WhereToBuy slug={racket.slug} />
      <div className="mt-4 grid gap-3 sm:flex">
        <Link href="/racketwijzer" className="btn bg-bal hover:bg-bal-donker">Past dit bij mij? Doe de racketwijzer</Link>
        <Link href={`/vergelijk?a=${racket.slug}`} className="btn border border-rand">Vergelijk dit racket</Link>
      </div>
    </div>
  );
}
