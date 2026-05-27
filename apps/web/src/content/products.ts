export type Product = {
  id: string;
  name: string;
  description: string;
  pricePence: number;
  priceLabel: string;
  sellingFast: boolean;
};

export const catalogueProducts: Product[] = [
  {
    id: 'frostfang-dice',
    name: 'Frostfang Dice Set',
    description: 'Hand-poured resin dice with metallic inlay.',
    pricePence: 1800,
    priceLabel: '£18.00',
    sellingFast: true,
  },
  {
    id: 'wyrmwatch-miniatures',
    name: 'Wyrmwatch Miniatures Pack',
    description: 'Set of five detailed fantasy miniatures.',
    pricePence: 2400,
    priceLabel: '£24.00',
    sellingFast: false,
  },
  {
    id: 'midnight-grimoire',
    name: 'Midnight Grimoire Journal',
    description: 'A5 faux-leather notebook for campaign notes.',
    pricePence: 1200,
    priceLabel: '£12.00',
    sellingFast: true,
  },
  {
    id: 'emberlight-paints',
    name: 'Emberlight Paint Set',
    description: 'Twelve acrylic paints for miniatures and terrain.',
    pricePence: 3200,
    priceLabel: '£32.00',
    sellingFast: false,
  },
  {
    id: 'lantern-grove-board',
    name: 'Lantern Grove Board Game',
    description: 'Cooperative woodland adventure for 2–4 players.',
    pricePence: 4500,
    priceLabel: '£45.00',
    sellingFast: true,
  },
  {
    id: 'arcane-token-tin',
    name: 'Arcane Token Tin',
    description: 'Magnetic tin with assorted spell and condition tokens.',
    pricePence: 1600,
    priceLabel: '£16.00',
    sellingFast: false,
  },
];

const productById = new Map(catalogueProducts.map((product) => [product.id, product]));

export function getProductById(productId: string): Product | undefined {
  return productById.get(productId);
}

export const productPriceById = Object.fromEntries(
  catalogueProducts.map((product) => [product.id, product.pricePence]),
) as Record<string, number>;
