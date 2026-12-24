/**
 * The partner shops. A shop only gets a button for a racket after a partner programme is approved for THIS site
 * and a confirmed link exists (docs/winkels.md). Never use made-up tracking parameters.
 */
export type RetailerId = 'bolcom' | 'passasports' | 'plutosport' | 'hockeycity' | 'daka' | 'decathlon' | 'jumbosports';

export const RETAILERS: Record<RetailerId, { name: string; network: 'bol_partner' | 'tradetracker' | 'awin' | 'daisycon' | 'odyssey'; approvedForThisSite: boolean }> = {
  bolcom: { name: 'bol.com', network: 'bol_partner', approvedForThisSite: false },
  passasports: { name: 'PassaSports', network: 'tradetracker', approvedForThisSite: false },
  plutosport: { name: 'Plutosport', network: 'awin', approvedForThisSite: false },
  hockeycity: { name: 'HockeyCity', network: 'tradetracker', approvedForThisSite: false },
  daka: { name: 'Daka', network: 'daisycon', approvedForThisSite: false },
  decathlon: { name: 'Decathlon', network: 'odyssey', approvedForThisSite: false },
  jumbosports: { name: 'Jumbo Sports', network: 'daisycon', approvedForThisSite: false },
};

/** Fixed shipping per shop from public terms, with source and date; unknown is null and is shown as such. */
export const SHIPPING: Record<RetailerId, { eur: number | null; source: string; checkedAt: string } | null> = {
  bolcom: null, passasports: null, plutosport: null, hockeycity: null, daka: null, decathlon: null, jumbosports: null,
};

/** Shops that may show a button: approved for this site. Nothing is approved yet. */
export function activeRetailers(): RetailerId[] {
  return (Object.keys(RETAILERS) as RetailerId[]).filter((id) => RETAILERS[id].approvedForThisSite);
}
