import Link from 'next/link';
import { Carousel } from '@/components/Carousel';
import { HeroVisual } from '@/components/HeroVisual';
import { RacketCard } from '@/components/RacketCard';
import { RacketShape } from '@/components/RacketShape';
import { getRacket, RACKETS } from '@/catalog/rackets';
import { ARTICLES } from '@/content/articles';
import { FEATURED } from '@/content/featured';

const QUICK = [
  { href: '/racketwijzer?niveau=beginner&stijl=allround', title: 'Ik begin net', text: 'Makkelijk spelen staat voorop.' },
  { href: '/racketwijzer?niveau=gevorderd&stijl=controle', title: 'Ik wil controle', text: 'Plaatsen en de bal in het spel houden.' },
  { href: '/racketwijzer?niveau=gevorderd&stijl=kracht', title: 'Ik wil kracht', text: 'Smashen en punten afmaken.' },
];

const STEPS = [
  { title: 'Drie vragen', text: 'Je niveau, je speelstijl en eventueel je budget. Zonder account of e-mailadres.' },
  { title: 'Met redenen', text: 'Bij elk racket staat waarom het een logische richting is.' },
  { title: 'Met bron', text: 'Elke eigenschap heeft een bron en datum. Wat we niet weten, staat als onbekend.' },
];

const SHAPES = [
  { shape: 'rond', title: 'Rond', text: 'Meestal controle en gemak.' },
  { shape: 'druppel', title: 'Druppel', text: 'Een middenweg.' },
  { shape: 'diamant', title: 'Diamant', text: 'Vaak meer kracht, vraagt timing.' },
] as const;

export default function HomePage() {
  return (
    <>
      <div className="bg-gradient-to-b from-mist to-white">
        <div className="wrap grid items-center gap-8 py-8 sm:py-12 md:grid-cols-[1.2fr_0.8fr] md:items-start md:gap-14">
          <div>
            <p className="eyebrow">Eerlijk racketadvies op maat</p>
            <h1 className="mt-3 max-w-2xl text-[2.6rem] sm:text-6xl">Vind het padelracket dat bij je past</h1>
            <p className="lead mt-4 max-w-xl">
              Beantwoord drie korte vragen. Je krijgt rackets die een logische richting zijn, met de redenen erbij.
            </p>
            <div className="mt-6 grid gap-3 sm:flex">
              <Link href="/racketwijzer" className="btn bg-bal hover:bg-bal-donker">Start de racketwijzer</Link>
              <Link href="/rackets" className="btn border border-rand bg-white">Bekijk {RACKETS.length} rackets</Link>
            </div>
          </div>
          <HeroVisual />
        </div>
      </div>

      <section className="wrap mt-6" aria-labelledby="uitgelicht">
        <h2 id="uitgelicht" className="text-2xl">Uitgelichte rackets</h2>
        <p className="mt-1 text-sm text-lijngrijs">
          Een keuze van de redactie uit verschillende speelstijlen en prijzen. Het is geen ranglijst.
        </p>
        <div className="mt-3">
          <Carousel label="Uitgelichte rackets">
            {FEATURED.map((f) => {
              const racket = getRacket(f.slug);
              if (!racket?.available) return null;
              return (
                <li key={f.slug} className="flex w-[82%] shrink-0 snap-start flex-col sm:w-[20rem]">
                  <span className="eyebrow mb-2">{f.label}</span>
                  <div className="flex-1">
                    <RacketCard racket={racket}>
                      <span className="mt-3 block text-sm text-lijngrijs">{f.why}</span>
                    </RacketCard>
                  </div>
                </li>
              );
            })}
          </Carousel>
        </div>
      </section>

      <section className="wrap mt-8" aria-labelledby="snel">
        <h2 id="snel" className="text-2xl">Snel kiezen</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-3">
          {QUICK.map((q) => (
            <li key={q.href}>
              <Link href={q.href} className="card card-link block h-full p-5">
                <span className="block font-heading text-lg font-bold">{q.title}</span>
                <span className="mt-1 block text-sm text-lijngrijs">{q.text}</span>
                <span className="mt-3 block text-sm font-semibold text-court">Bekijk de rackets →</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap mt-12" aria-labelledby="vorm">
        <h2 id="vorm" className="text-2xl">De vorm zegt veel</h2>
        <ul className="mt-4 grid grid-cols-3 gap-3">
          {SHAPES.map((s) => (
            <li key={s.shape}>
              <Link href={`/rackets#${s.shape}`} className="card card-link block h-full p-3 text-center">
                <RacketShape shape={s.shape} className="mx-auto h-24 w-auto" />
                <span className="mt-2 block font-heading font-bold">{s.title}</span>
                <span className="mt-1 block text-xs text-lijngrijs sm:text-sm">{s.text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12 bg-mist py-10" aria-labelledby="werkwijze">
        <div className="wrap">
          <h2 id="werkwijze" className="text-2xl">Zo werkt het advies</h2>
          <ol className="mt-5 grid gap-4 sm:grid-cols-3">
            {STEPS.map((s, i) => (
              <li key={s.title} className="card p-5">
                <span className="grid size-9 place-items-center rounded-full bg-court font-bold text-white">{i + 1}</span>
                <h3 className="mt-3 text-lg font-bold">{s.title}</h3>
                <p className="mt-1 text-sm">{s.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-5">
            <Link href="/zo-werkt-ons-advies" className="font-semibold text-court underline">Lees alle regels van het advies</Link>
          </p>
        </div>
      </section>

      <section className="wrap mt-12" aria-labelledby="lezen">
        <h2 id="lezen" className="text-2xl">Uit de kennisbank</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-3">
          {ARTICLES.slice(0, 3).map((a) => (
            <li key={a.slug}>
              <Link href={`/kennis/${a.slug}`} className="card card-link block h-full p-5">
                <span className="block font-heading font-bold leading-snug">{a.title}</span>
                <span className="mt-2 block text-sm text-lijngrijs">{a.description}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
