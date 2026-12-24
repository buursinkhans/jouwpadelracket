/** Funnel events of the validation phase (same names as jouwhockeystick.nl, so reports can be compared). */
export type AnalyticsEvent =
  | { name: 'quiz_start'; source: string }
  | { name: 'quiz_complete'; ruleSetVersion: string; resultCount: number }
  | { name: 'interest_submit'; source: string }
  | {
      name: 'retailer_click';
      retailer: string;
      racket: string;
      placement: 'racketwijzer' | 'racketpagina' | 'catalogus';
      linkType: 'product' | 'search';
    };
