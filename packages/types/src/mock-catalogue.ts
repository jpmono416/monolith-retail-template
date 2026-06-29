export type MockCatalogueProduct = {
  id: string;
  name: string;
  pricePence: number;
};

/** Canonical mock shop catalogue — keep API checkout and web catalogue in sync. */
export const mockCatalogueProducts: readonly MockCatalogueProduct[] = [
  { id: 'ceramic-mug', name: 'Handmade Ceramic Mug', pricePence: 2200 },
  { id: 'soy-candle', name: 'Scented Soy Candle', pricePence: 1800 },
  { id: 'serving-board', name: 'Wooden Serving Board', pricePence: 3500 },
  { id: 'wool-scarf', name: 'Knitted Wool Scarf', pricePence: 2800 },
  { id: 'artisan-notebook', name: 'Artisan Notebook', pricePence: 1400 },
  { id: 'house-plant', name: 'Indoor House Plant', pricePence: 2400 },
] as const;
