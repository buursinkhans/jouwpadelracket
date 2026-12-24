import Link from 'next/link';
import { RACKETS } from '@/catalog/rackets';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Padelrackets vergelijken',
  description: 'Padelrackets met vorm, balans, gewicht en richtprijs, steeds met bron en datum.',
  path: '/rackets',
});

export default function RacketsPage() {
  return (
    <>
      <h1 className="text-2xl font-bold">Padelrackets</h1>
      {RACKETS.length === 0 ? (
        <p className="mt-4">De catalogus is nog leeg. Rackets komen erin zodra de gegevens bij de bron zijn gecontroleerd.</p>
      ) : (
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {RACKETS.map((r) => (
            <li key={r.slug} className="rounded border border-slate-200 p-3">
              <Link href={`/rackets/${r.slug}`} className="font-medium underline">{r.brand} {r.name}</Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
