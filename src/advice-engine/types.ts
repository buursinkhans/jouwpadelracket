import type { Racket } from '@/catalog/schema';

export const LEVELS = ['beginner', 'gevorderd', 'wedstrijd'] as const;
export const STYLES = ['controle', 'allround', 'kracht'] as const;

export type Answers = {
  level: (typeof LEVELS)[number];
  style: (typeof STYLES)[number];
  /** Absolute maximum in euros; rackets with a known list price above it are left out. */
  maxBudgetEur?: number;
};

export type ReasonCode =
  | 'shape-fits-style'
  | 'shape-suits-level'
  | 'balance-fits-style'
  | 'within-budget'
  | 'weight-moderate';

export type Reason = { code: ReasonCode; text: string };

export type Scored = { racket: Racket; score: number; reasons: Reason[] };

export type AdviceResult = {
  ruleSetVersion: string;
  results: Scored[];
  /** Honest message when nothing fits or the data is too thin; never a loosened hard rule. */
  note: string | null;
};
