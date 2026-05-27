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
    id: 'amethyst-pendant',
    name: 'Amethyst Crystal Pendant',
    description: 'Polished amethyst on a silver-tone chain, ready to wear.',
    pricePence: 1800,
    priceLabel: '£18.00',
    sellingFast: true,
  },
  {
    id: 'sandalwood-incense-bundle',
    name: 'Sandalwood Incense Bundle',
    description: 'Hand-rolled sticks with a warm, woody aroma for home rituals.',
    pricePence: 2400,
    priceLabel: '£24.00',
    sellingFast: false,
  },
  {
    id: 'lavender-aromatherapy-oil',
    name: 'Lavender Aromatherapy Oil',
    description: '10ml essential oil blend for diffusers and pulse-point use.',
    pricePence: 1200,
    priceLabel: '£12.00',
    sellingFast: true,
  },
  {
    id: 'moonstone-dreamcatcher',
    name: 'Moonstone Dreamcatcher',
    description: 'Handwoven hoop with feathers and moonstone accents.',
    pricePence: 3200,
    priceLabel: '£32.00',
    sellingFast: false,
  },
  {
    id: 'handmade-gemstone-bracelet',
    name: 'Handmade Gemstone Bracelet',
    description: 'Locally made stretch bracelet with mixed natural stones.',
    pricePence: 4500,
    priceLabel: '£45.00',
    sellingFast: true,
  },
  {
    id: 'rider-waite-tarot',
    name: 'Rider-Waite Tarot Deck',
    description: 'Classic 78-card deck for readings and divination practice.',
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
