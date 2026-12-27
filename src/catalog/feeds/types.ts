/** One row of a shop's product feed, in the shape every network parser returns. */
export type FeedRow = {
  title: string;
  brand: string;
  ean?: string;
  articleCode?: string;
  /** Current price incl. btw. From-prices in a feed are never read (CLAUDE.md, no discount claims). */
  priceEur: number;
  inStock: boolean;
  /** The network's tracking link from the feed itself; never built by hand. */
  clickUrl: string;
  /** Title, category and description, used only to check that the row is about padel. */
  context: string;
};
