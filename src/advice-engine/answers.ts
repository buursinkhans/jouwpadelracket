import { LEVELS, STYLES, type Answers } from './types';

/** Reads the wizard answers from search params. Returns null when a required answer is missing or invalid. */
export function parseAnswers(params: Record<string, string | string[] | undefined>): Answers | null {
  const one = (k: string) => (Array.isArray(params[k]) ? params[k]?.[0] : params[k]);
  const level = LEVELS.find((l) => l === one('niveau'));
  const style = STYLES.find((s) => s === one('stijl'));
  if (!level || !style) return null;
  const budget = Number(one('budget'));
  return {
    level,
    style,
    ...(Number.isFinite(budget) && budget > 0 && budget < 2000 ? { maxBudgetEur: Math.round(budget) } : {}),
  };
}
