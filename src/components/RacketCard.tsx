import Link from 'next/link';
import type { Racket } from '@/catalog/schema';
import { formatEur } from '@/lib/format';
import { RacketShape } from './RacketShape';

/** One racket as a card; the whole card is the link. Extra content (advice reasons) goes below. */
export function RacketCard({ racket, children }: { racket: Racket; children?: React.ReactNode }) {
  const shape = racket.shape.status === 'confirmed' ? racket.shape.value : null;
  const chips = [
    shape,
    racket.balance.status === 'confirmed' ? `balans ${racket.balance.value}` : null,
  ].filter(Boolean);
  return (
    <Link href={`/rackets/${racket.slug}`} className="card card-link block h-full p-4">
      <span className="flex gap-4">
        <RacketShape shape={shape} className="h-24 w-auto shrink-0 rounded-xl bg-mist p-2" />
        <span className="min-w-0 flex-1">
          <span className="block text-xs font-semibold uppercase tracking-wide text-lijngrijs">{racket.brand}</span>
          <span className="block font-heading text-lg font-bold leading-tight">{racket.name}</span>
          <span className="mt-2 flex flex-wrap gap-1.5">
            {chips.map((c) => (
              <span key={c} className="rounded-full bg-mist px-2.5 py-0.5 text-xs">{c}</span>
            ))}
          </span>
          {racket.listPriceEur.status === 'confirmed' && (
            <span className="mt-2 block text-sm">
              Richtprijs <strong>{formatEur(racket.listPriceEur.value)}</strong>
            </span>
          )}
        </span>
      </span>
      {children}
    </Link>
  );
}
