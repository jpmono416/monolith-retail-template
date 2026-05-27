export type MockProduct = {
  id: string;
  name: string;
  pricePence: number;
};

export const mockProducts: MockProduct[] = [
  { id: 'frostfang-dice', name: 'Frostfang Dice Set', pricePence: 1800 },
  { id: 'wyrmwatch-miniatures', name: 'Wyrmwatch Miniatures Pack', pricePence: 2400 },
  { id: 'midnight-grimoire', name: 'Midnight Grimoire Journal', pricePence: 1200 },
  { id: 'emberlight-paints', name: 'Emberlight Paint Set', pricePence: 3200 },
  { id: 'lantern-grove-board', name: 'Lantern Grove Board Game', pricePence: 4500 },
  { id: 'arcane-token-tin', name: 'Arcane Token Tin', pricePence: 1600 },
];

export const mockProductsById = new Map(
  mockProducts.map((product) => [product.id, product] as const),
);
