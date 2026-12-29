'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import net from '@/assets/home/rackets-net.jpg';
import court from '@/assets/home/rackets-baan.jpg';
import above from '@/assets/home/racket-van-boven.jpg';

/**
 * Stock photos (see src/assets/home/SOURCES.md), cross-fading like the hero on jouwhockeystick.nl: pauses on hover,
 * stops after three rounds, and nothing moves with prefers-reduced-motion.
 */
const PHOTOS = [
  { src: net, alt: 'Padelracket met drie ballen tegen het net' },
  { src: court, alt: 'Twee padelrackets en ballen bij het net op een indoorbaan' },
  { src: above, alt: 'Padelracket en bal op de baan, van boven gezien' },
];

const INTERVAL_MS = 6_000;
const MAX_STEPS = 3 * PHOTOS.length;

export function HeroPhotos() {
  const [steps, setSteps] = useState(0);
  const [paused, setPaused] = useState(false);
  const index = steps % PHOTOS.length;

  useEffect(() => {
    if (paused || steps >= MAX_STEPS || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setTimeout(() => setSteps((n) => n + 1), INTERVAL_MS);
    return () => window.clearTimeout(timer);
  }, [steps, paused]);

  return (
    <div
      className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[1.75rem] shadow-card-hover ring-1 ring-inkt/5"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {PHOTOS.map((photo, i) => (
        <Image
          key={photo.alt}
          src={photo.src}
          alt={photo.alt}
          priority={i === 0}
          placeholder="blur"
          sizes="(min-width: 768px) 384px, 90vw"
          aria-hidden={i !== index}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 motion-reduce:transition-none ${
            i === index ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ))}
    </div>
  );
}
