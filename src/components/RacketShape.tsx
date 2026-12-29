/** Own schematic drawing of a racket head shape. It is an illustration, not a picture of the product. */
const HEADS = {
  rond: 'M50 8C74 8 90 27 90 51S72 94 50 94 10 75 10 51 26 8 50 8Z',
  druppel: 'M50 6C76 6 89 22 89 43C89 68 66 94 50 94S11 68 11 43C11 22 24 6 50 6Z',
  diamant: 'M50 5L80 10Q94 16 90 32L63 85Q58 94 50 94T37 85L10 32Q6 16 20 10Z',
} as const;

const HOLES = [
  [38, 30], [50, 30], [62, 30],
  [32, 42], [44, 42], [56, 42], [68, 42],
  [38, 54], [50, 54], [62, 54],
  [44, 66], [56, 66],
];

export function RacketShape({ shape, className }: { shape: keyof typeof HEADS | null; className?: string }) {
  return (
    <svg viewBox="0 0 100 140" className={className} aria-hidden="true" focusable="false">
      <rect x="43" y="88" width="14" height="44" rx="5" className="fill-inkt" />
      <path d={HEADS[shape ?? 'druppel']} className="fill-white stroke-court" strokeWidth="7" strokeDasharray={shape ? undefined : '10 7'} />
      {/* An unknown shape must not look like a confirmed one: dashed, with a question mark. */}
      {shape ? (
        HOLES.map(([cx, cy]) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="3" className="fill-rand" />)
      ) : (
        <text x="50" y="66" textAnchor="middle" fontSize="44" fontWeight="700" className="fill-court">?</text>
      )}
    </svg>
  );
}
