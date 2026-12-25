import { RACKETS } from '@/catalog/rackets';
import { advise } from '@/advice-engine/engine';
import { parseAnswers } from '@/advice-engine/answers';
import { PageHeader } from '@/components/PageHeader';
import { RacketCard } from '@/components/RacketCard';
import { TrackOnMount } from '@/components/TrackOnMount';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Racketwijzer: welk padelracket past bij jou?',
  description: 'Drie vragen over niveau, speelstijl en budget. Je ziet rackets die een logische richting zijn, met redenen.',
  path: '/racketwijzer',
});

const LEVEL_OPTIONS = [
  { value: 'beginner', label: 'Beginner' },
  { value: 'gevorderd', label: 'Gevorderd' },
  { value: 'wedstrijd', label: 'Wedstrijdspeler' },
];
const STYLE_OPTIONS = [
  { value: 'controle', label: 'Controle en plaatsen' },
  { value: 'allround', label: 'Allround' },
  { value: 'kracht', label: 'Kracht en smash' },
];

function Choices({ legend, name, options, selected }: { legend: string; name: string; options: { value: string; label: string }[]; selected: string }) {
  return (
    <fieldset>
      <legend className="font-heading font-bold">{legend}</legend>
      <div className="mt-2 grid gap-2 sm:grid-cols-3">
        {options.map((o) => (
          <label key={o.value} className="flex min-h-12 cursor-pointer items-center gap-3 rounded-2xl border border-rand bg-white px-4 has-[:checked]:border-court has-[:checked]:bg-mist has-[:checked]:font-semibold">
            <input type="radio" name={name} value={o.value} defaultChecked={o.value === selected} className="size-4 accent-court" />
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default async function RacketwijzerPage({ searchParams }: PageProps<'/racketwijzer'>) {
  const answers = parseAnswers(await searchParams);
  const advice = answers ? advise(RACKETS, answers) : null;
  return (
    <>
      <PageHeader eyebrow="Drie vragen" title="Racketwijzer">
        <p>Je krijgt hooguit vijf rackets, met bij elk de redenen.</p>
      </PageHeader>
      {!advice && <TrackOnMount event={{ name: 'quiz_start', source: 'racketwijzer' }} />}
      {advice && (
        <TrackOnMount event={{ name: 'quiz_complete', ruleSetVersion: advice.ruleSetVersion, resultCount: advice.results.length }} />
      )}
      <div className="wrap mt-4">
        {/* The action jumps to the result, which sits below the fold on a phone. */}
        <form method="get" action="/racketwijzer#advies" className="card grid gap-5 p-5">
          <Choices legend="Wat is je niveau?" name="niveau" options={LEVEL_OPTIONS} selected={answers?.level ?? 'beginner'} />
          <Choices legend="Hoe speel je het liefst?" name="stijl" options={STYLE_OPTIONS} selected={answers?.style ?? 'allround'} />
          <label className="grid gap-2 font-heading font-bold">
            Maximaal budget in euro (optioneel)
            <input name="budget" type="number" inputMode="numeric" min="30" max="1999" defaultValue={answers?.maxBudgetEur} className="min-h-12 rounded-2xl border border-rand px-4 font-sans font-normal sm:max-w-xs" />
          </label>
          <button className="btn cursor-pointer bg-bal hover:bg-bal-donker">Toon advies</button>
        </form>
      </div>
      {advice && (
        <section id="advies" className="wrap mt-8" aria-live="polite">
          <h2 className="text-2xl">Jouw advies</h2>
          {advice.note && <p className="card mt-3 p-4">{advice.note}</p>}
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {advice.results.map(({ racket, reasons }) => (
              <li key={racket.slug}>
                <RacketCard racket={racket}>
                  <span className="mt-3 block border-t border-rand pt-3 text-sm">
                    {reasons.map((r) => (
                      <span key={r.code} className="flex gap-2">
                        <span aria-hidden="true" className="text-court">✓</span>
                        <span>{r.text}</span>
                      </span>
                    ))}
                  </span>
                </RacketCard>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-lijngrijs">
            We rekenen met de richtprijs: de adviesprijs van het merk. In de winkel kan de prijs anders zijn. Bij een gelijke
            score staat de lagere richtprijs eerst. Regelset {advice.ruleSetVersion}. Dit advies is een richting, geen garantie.
          </p>
        </section>
      )}
    </>
  );
}
