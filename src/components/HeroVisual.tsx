import Link from 'next/link';
import { RacketShape } from './RacketShape';

/**
 * The large image next to the homepage title, in the same frame as the photo on jouwhockeystick.nl. Until there is an
 * own photo of rackets it shows our schematic drawings on a court. It repeats the wizard link, so it is hidden from
 * screen readers and skipped by the keyboard.
 */
export function HeroVisual() {
  return (
    <Link href="/racketwijzer" aria-hidden="true" tabIndex={-1} className="mx-auto block w-full max-w-sm">
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.75rem] bg-court shadow-card-hover md:aspect-[4/5]">
        <div className="absolute inset-5 rounded-lg border-2 border-white/35" />
        <div className="absolute inset-x-5 top-1/2 border-t-2 border-white/35" />
        <div className="absolute bottom-5 left-1/2 top-1/2 border-l-2 border-white/35" />
        <RacketShape shape="rond" className="absolute left-[6%] top-[20%] h-[62%] w-auto -rotate-[18deg] drop-shadow-xl" />
        <RacketShape shape="diamant" className="absolute right-[6%] top-[20%] h-[62%] w-auto rotate-[18deg] drop-shadow-xl" />
        <RacketShape shape="druppel" className="absolute left-1/2 top-[12%] h-[72%] w-auto -translate-x-1/2 drop-shadow-2xl" />
        <span className="absolute bottom-[9%] right-[18%] size-10 rounded-full bg-bal shadow-lg" />
      </div>
    </Link>
  );
}
