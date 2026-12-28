'use client';

import { useRef } from 'react';

/** Horizontal scroll-snap row. Swiping and keyboard scrolling work without script; the buttons help mouse users. */
export function Carousel({ label, children }: { label: string; children: React.ReactNode }) {
  const list = useRef<HTMLUListElement>(null);
  const move = (direction: 1 | -1) => {
    const el = list.current;
    if (!el) return;
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({ left: direction * el.clientWidth * 0.9, behavior: smooth ? 'smooth' : 'auto' });
  };
  return (
    <div>
      <ul
        ref={list}
        aria-label={label}
        className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-4 pt-1 sm:-mx-1 sm:scroll-px-1 sm:px-1"
      >
        {children}
      </ul>
      <div className="hidden justify-end gap-2 sm:flex">
        <button type="button" className="btn border border-rand bg-white" onClick={() => move(-1)} aria-label="Vorige rackets">←</button>
        <button type="button" className="btn border border-rand bg-white" onClick={() => move(1)} aria-label="Volgende rackets">→</button>
      </div>
    </div>
  );
}
