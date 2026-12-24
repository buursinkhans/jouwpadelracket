import { RACKETS } from '@/catalog/rackets';
import { advise } from '@/advice-engine/engine';
import { parseAnswers } from '@/advice-engine/answers';
import { TrackOnMount } from '@/components/TrackOnMount';
import { pageMetadata } from '@/lib/site';
import Link from 'next/link';

export const metadata = pageMetadata({
  title: 'Racketwijzer: welk padelracket past bij jou?',
  description: 'Drie vragen over niveau, speelstijl en budget. Je ziet rackets die een logische richting zijn, met redenen.',
  path: '/racketwijzer',
});

export default async function RacketwijzerPage({ searchParams }: PageProps<'/racketwijzer'>) {
  const answers = parseAnswers(await searchParams);
  const advice = answers ? advise(RACKETS, answers) : null;
  return (
    <>
      <h1 className="text-2xl font-bold">Racketwijzer</h1>
      {!advice && <TrackOnMount event={{ name: 'quiz_start', source: 'racketwijzer' }} />}
      {advice && (
        <TrackOnMount event={{ name: 'quiz_complete', ruleSetVersion: advice.ruleSetVersion, resultCount: advice.results.length }} />
      )}
      <form method="get" className="mt-4 grid max-w-sm gap-3">
        <label className="grid gap-1">Niveau
          <select name="niveau" defaultValue={answers?.level ?? 'beginner'} className="rounded border p-2">
            <option value="beginner">Beginner</option>
            <option value="gevorderd">Gevorderd</option>
            <option value="wedstrijd">Wedstrijdspeler</option>
          </select>
        </label>
        <label className="grid gap-1">Speelstijl
          <select name="stijl" defaultValue={answers?.style ?? 'allround'} className="rounded border p-2">
            <option value="controle">Controle en plaatsen</option>
            <option value="allround">Allround</option>
            <option value="kracht">Kracht en smash</option>
          </select>
        </label>
        <label className="grid gap-1">Maximaal budget in euro (optioneel)
          <input name="budget" type="number" min="30" max="1999" defaultValue={answers?.maxBudgetEur} className="rounded border p-2" />
        </label>
        <button className="rounded bg-accent px-4 py-2 font-medium text-white">Toon advies</button>
      </form>
      {advice && (
        <section className="mt-8" aria-live="polite">
          <h2 className="text-xl font-semibold">Jouw advies</h2>
          {advice.note && <p className="mt-2">{advice.note}</p>}
          <ul className="mt-3 grid gap-3">
            {advice.results.map(({ racket, reasons }) => (
              <li key={racket.slug} className="rounded border border-slate-200 p-3">
                <Link className="font-medium underline" href={`/rackets/${racket.slug}`}>{racket.brand} {racket.name}</Link>
                <ul className="mt-1 list-disc pl-5 text-sm">
                  {reasons.map((r) => <li key={r.code}>{r.text}</li>)}
                </ul>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-slate-600">We rekenen met de richtprijs: de adviesprijs van het merk. In de winkel kan de prijs anders zijn. Bij een gelijke
            score staat de lagere richtprijs eerst. Regelset {advice.ruleSetVersion}. Dit advies is een richting, geen garantie.</p>
        </section>
      )}
    </>
  );
}
