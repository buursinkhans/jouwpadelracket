import type { Racket } from '@/catalog/schema';
import { RULE_SET_VERSION } from './ruleSetVersion';
import type { AdviceResult, Answers, Reason, ReasonCode, Scored } from './types';

/** Hard filters exclude a racket. Unknown data never excludes and never counts as a match. */
export function passesHardFilters(racket: Racket, answers: Answers): boolean {
  if (!racket.available) return false;
  // A diamond-shaped racket is not offered to a beginner (confirmed shape only).
  if (answers.level === 'beginner' && racket.shape.status === 'confirmed' && racket.shape.value === 'diamant') {
    return false;
  }
  if (
    answers.maxBudgetEur !== undefined &&
    racket.listPriceEur.status === 'confirmed' &&
    racket.listPriceEur.value > answers.maxBudgetEur
  ) {
    return false;
  }
  return true;
}

const SHAPE_FOR_STYLE = { controle: 'rond', allround: 'druppel', kracht: 'diamant' } as const;
/** Balance points per style. For control a middle balance is a partial fit, because it is not head-heavy. */
const BALANCE_FOR_STYLE: Record<Answers['style'], Partial<Record<'laag' | 'midden' | 'hoog', number>>> = {
  controle: { laag: 2, midden: 1 },
  allround: { midden: 2 },
  kracht: { hoog: 2 },
};
const SHAPE_NAME = { rond: 'Een ronde vorm', druppel: 'Een druppelvorm', diamant: 'Een diamantvorm' } as const;
/** Reasons that say something about the player; budget alone never makes a racket a match. */
const FIT_CODES: readonly ReasonCode[] = ['shape-fits-style', 'shape-suits-level', 'balance-fits-style'];

export function scoreRacket(racket: Racket, answers: Answers): Scored {
  const reasons: Reason[] = [];
  let score = 0;
  const beginner = answers.level === 'beginner';
  if (racket.shape.status === 'confirmed' && racket.shape.value === SHAPE_FOR_STYLE[answers.style]) {
    // For a beginner the level weighs more than the playing style.
    score += beginner ? 1 : 3;
    reasons.push({
      code: 'shape-fits-style',
      text: `${SHAPE_NAME[racket.shape.value]} is een logische richting bij jouw speelstijl.`,
    });
  }
  if (racket.balance.status === 'confirmed') {
    const points = BALANCE_FOR_STYLE[answers.style][racket.balance.value];
    if (points) {
      score += beginner ? 1 : points;
      reasons.push({ code: 'balance-fits-style', text: `De balans (${racket.balance.value}) past bij jouw speelstijl.` });
    }
  }
  if (beginner && racket.shape.status === 'confirmed' && racket.shape.value === 'rond') {
    score += 3;
    reasons.push({ code: 'shape-suits-level', text: 'Een ronde vorm is gemakkelijker te spelen voor wie net begint.' });
  }
  if (beginner && racket.weightG.status === 'confirmed' && racket.weightG.value.max <= 365) {
    score += 1;
    reasons.push({ code: 'weight-moderate', text: 'Met hooguit 365 gram is het een licht tot gemiddeld racket, wat voor een beginner vaak prettig is.' });
  }
  if (
    answers.maxBudgetEur !== undefined &&
    racket.listPriceEur.status === 'confirmed' &&
    racket.listPriceEur.value <= answers.maxBudgetEur
  ) {
    reasons.push({ code: 'within-budget', text: 'De richtprijs valt binnen jouw budget.' });
  }
  return { racket, score, reasons };
}

const price = (r: Racket) => (r.listPriceEur.status === 'confirmed' ? r.listPriceEur.value : Number.MAX_SAFE_INTEGER);

/**
 * Ranks the rackets that pass the hard filters. Shop fees and shops play no role in the score.
 * Equal scores: the lower list price first, then the slug. Colour variants of one model appear once.
 */
export function advise(rackets: readonly Racket[], answers: Answers): AdviceResult {
  const passing = rackets.filter((r) => passesHardFilters(r, answers));
  const seen = new Set<string>();
  const scored = passing
    .map((r) => scoreRacket(r, answers))
    // At least two visible reasons per advice (CLAUDE.md), and at least one about the player.
    .filter((s) => s.reasons.length >= 2 && s.reasons.some((r) => FIT_CODES.includes(r.code)))
    .sort((a, b) => b.score - a.score || price(a.racket) - price(b.racket) || a.racket.slug.localeCompare(b.racket.slug))
    .filter((s) => {
      const key = s.racket.model ?? s.racket.slug;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .slice(0, 5);
  const note =
    scored.length === 0
      ? passing.length === 0
        ? 'Met deze keuzes vinden we geen racket in onze catalogus. We versoepelen geen voorwaarden; pas je budget of niveau aan.'
        : 'Binnen deze keuzes hebben we geen passende vorm of te weinig bevestigde gegevens voor een onderbouwde richting. Kies een andere speelstijl of een hoger budget.'
      : null;
  return { ruleSetVersion: RULE_SET_VERSION, results: scored, note };
}
