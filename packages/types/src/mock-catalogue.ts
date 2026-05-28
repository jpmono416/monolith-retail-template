export type MockCatalogueProduct = {
  id: string;
  name: string;
  pricePence: number;
};

/** Canonical mock shop catalogue — keep API checkout and web catalogue in sync. */
export const mockCatalogueProducts: readonly MockCatalogueProduct[] = [
  { id: 'agate-star', name: 'Agate Star', pricePence: 1800 },
  { id: 'amethyst-box', name: 'Amethyst Box', pricePence: 2400 },
  { id: 'glass-elephant', name: 'Glass Elephant', pricePence: 1200 },
  { id: 'stained-glass-raven', name: 'Stained Glass Raven', pricePence: 3200 },
  { id: 'crystal-frog-family', name: 'Crystal Frog Family', pricePence: 4500 },
  { id: 'shrooms-bag', name: 'Shrooms Bag', pricePence: 1600 },
] as const;
