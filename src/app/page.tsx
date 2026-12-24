import Link from 'next/link';
import { RACKETS } from '@/catalog/rackets';

export default function HomePage() {
  return (
    <>
      <h1 className="text-3xl font-bold">Vind het padelracket dat bij je past</h1>
      <p className="mt-3 max-w-prose">
        Beantwoord drie korte vragen over je niveau, speelstijl en budget. Je krijgt rackets die een logische richting
        zijn, met de redenen erbij. Winkelvergoedingen tellen niet mee.
      </p>
      <p className="mt-6">
        <Link href="/racketwijzer" className="rounded bg-accent px-4 py-2 font-medium text-white">Start de racketwijzer</Link>
      </p>
      {RACKETS.length === 0 && (
        <p className="mt-8 rounded border border-slate-200 p-4 text-sm">
          We bouwen de catalogus op. Rackets komen er pas in met een bron en datum per eigenschap.
        </p>
      )}
    </>
  );
}
