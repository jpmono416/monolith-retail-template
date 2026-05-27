export type MockProduct = {
  id: string;
  name: string;
  pricePence: number;
};

export const mockProducts: MockProduct[] = [
  { id: 'amethyst-pendant', name: 'Amethyst Crystal Pendant', pricePence: 1800 },
  { id: 'sandalwood-incense-bundle', name: 'Sandalwood Incense Bundle', pricePence: 2400 },
  { id: 'lavender-aromatherapy-oil', name: 'Lavender Aromatherapy Oil', pricePence: 1200 },
  { id: 'moonstone-dreamcatcher', name: 'Moonstone Dreamcatcher', pricePence: 3200 },
  { id: 'handmade-gemstone-bracelet', name: 'Handmade Gemstone Bracelet', pricePence: 4500 },
  { id: 'rider-waite-tarot', name: 'Rider-Waite Tarot Deck', pricePence: 1600 },
];

export const mockProductsById = new Map(
  mockProducts.map((product) => [product.id, product] as const),
);
