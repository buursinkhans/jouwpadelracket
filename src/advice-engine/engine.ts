import type { Racket } from '@/catalog/schema';
import { RULE_SET_VERSION } from './ruleSetVersion';
import type { AdviceResult, Answers, Reason, Scored } from './types';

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
const BALANCE_FOR_STYLE = { controle: 'laag', allround: 'midden', kracht: 'hoog' } as const;

export function scoreRacket(racket: Racket, answers: Answers): Scored {
  const reasons: Reason[] = [];
  let score = 0;
  if (racket.shape.status === 'confirmed' && racket.shape.value === SHAPE_FOR_STYLE[answers.style]) {
    score += 3;
    reasons.push({
      code: 'shape-fits-style',
      text: `De ${racket.shape.value}e vorm is een logische richting bij jouw speelstijl.`,
    });
  }
  if (racket.balance.status === 'confirmed' && racket.balance.value === BALANCE_FOR_STYLE[answers.style]) {
    score += 2;
    reasons.push({ code: 'balance-fits-style', text: `De balans (${racket.balance.value}) past bij jouw speelstijl.` });
  }
  if (answers.level === 'beginner' && racket.shape.status === 'confirmed' && racket.shape.value !== 'diamant') {
    score += 1;
    reasons.push({ code: 'shape-suits-level', text: 'Deze vorm is gemakkelijker te spelen voor wie net begint.' });
  }
  if (answers.level === 'beginner' && racket.weightG.status === 'confirmed' && racket.weightG.value.max <= 365) {
    score += 1;
    reasons.push({ code: 'weight-moderate', text: 'Met hooguit 365 gram is het een licht tot gemiddeld racket, wat voor een beginner vaak prettig is.' });
  }
  if (
    answers.maxBudgetEur !== undefined &&
    racket.listPriceEur.status === 'confirmed' &&
    racket.listPriceEur.value <= answers.maxBudgetEur
  ) {
    score += 1;
    reasons.push({ code: 'within-budget', text: 'De richtprijs valt binnen jouw budget.' });
  }
  return { racket, score, reasons };
}

/** Ranks the rackets that pass the hard filters. Shop fees and shops play no role in the score. */
export function advise(rackets: readonly Racket[], answers: Answers): AdviceResult {
  const passing = rackets.filter((r) => passesHardFilters(r, answers));
  const scored = passing
    .map((r) => scoreRacket(r, answers))
    // At least two visible reasons per advice (CLAUDE.md): fewer is too thin to present as a match.
    .filter((s) => s.reasons.length >= 2)
    .sort((a, b) => b.score - a.score || a.racket.slug.localeCompare(b.racket.slug))
    .slice(0, 5);
  const note =
    scored.length === 0
      ? passing.length === 0
        ? 'Met deze keuzes vinden we geen racket in onze catalogus. We versoepelen geen voorwaarden; pas je budget of niveau aan.'
        : 'We hebben van de beschikbare rackets te weinig bevestigde gegevens om een onderbouwde richting te geven.'
      : null;
  return { ruleSetVersion: RULE_SET_VERSION, results: scored, note };
}
