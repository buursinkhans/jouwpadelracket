import { isPriceFresh, offersFor, shippingEur } from '@/catalog/offers';
import { formatDate, formatEur } from '@/lib/format';
import { RETAILERS } from '@/lib/retailers';
import { RetailerLink } from './RetailerLink';

/** "Waar te koop" for one racket. Without an approved shop it says so and shows no button. */
export function WhereToBuy({ slug }: { slug: string }) {
  const now = new Date();
  const offers = offersFor(slug, now);
  if (offers.length === 0) {
    return <p className="mt-6 text-sm text-lijngrijs">Waar te koop volgt zodra de partnerwinkels voor deze site zijn goedgekeurd.</p>;
  }
  return (
    <section className="card mt-6 p-5" aria-labelledby="waar-te-koop">
      <h2 id="waar-te-koop" className="text-xl">Waar te koop</h2>
      <p className="mt-1 text-sm text-lijngrijs">
        Gesorteerd op prijs plus verzendkosten, waar die bekend zijn. De winkel is de verkoper; deze site krijgt een
        vergoeding via deze partnerlinks.
      </p>
      <ul className="mt-3 grid gap-3">
        {offers.map((o) => {
          const shipping = shippingEur(o);
          return (
            <li key={o.retailer} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-rand p-4">
              <div>
                <p className="font-semibold">{RETAILERS[o.retailer].name}</p>
                {isPriceFresh(o, now) && (
                  <p className="text-sm">
                    <strong>{formatEur(o.priceEur)}</strong>, {shipping === null ? 'verzendkosten onbekend' : `verzending ${formatEur(shipping)}`}
                    {!o.inStock && ', niet op voorraad volgens de winkel'}
                    <span className="block text-xs text-lijngrijs">Gelezen op {formatDate(o.readAt)}</span>
                  </p>
                )}
              </div>
              <RetailerLink href={o.url} retailer={o.retailer} racket={slug} label={`Bekijk prijs bij ${RETAILERS[o.retailer].name}`} />
            </li>
          );
        })}
      </ul>
    </section>
  );
}
