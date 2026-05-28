import { formatGbp } from '@/lib/basket';

export type Product = {
  id: string;
  name: string;
  description: string;
  pricePence: number;
  priceLabel: string;
  sellingFast: boolean;
  imageSrc: string;
  imageAlt: string;
};

type ProductPresentation = Omit<Product, 'id' | 'name' | 'pricePence' | 'priceLabel'>;

type CatalogueProductBase = Pick<Product, 'id' | 'name' | 'pricePence'>;

const mockCatalogueProducts: readonly CatalogueProductBase[] = [
  { id: 'agate-star', name: 'Agate Star', pricePence: 1800 },
  { id: 'amethyst-box', name: 'Amethyst Box', pricePence: 2400 },
  { id: 'glass-elephant', name: 'Glass Elephant', pricePence: 1200 },
  { id: 'stained-glass-raven', name: 'Stained Glass Raven', pricePence: 3200 },
  { id: 'crystal-frog-family', name: 'Crystal Frog Family', pricePence: 4500 },
  { id: 'shrooms-bag', name: 'Shrooms Bag', pricePence: 1600 },
] as const;

const productPresentationById: Record<string, ProductPresentation> = {
  'agate-star': {
    description:
      'A polished agate star with natural banding — a tactile piece for display or gifting.',
    sellingFast: true,
    imageSrc: '/images/products/agate-star.png',
    imageAlt: 'Polished agate star with natural banding',
  },
  'amethyst-box': {
    description:
      'A keepsake box filled with amethyst points and chips — ready to open or give.',
    sellingFast: false,
    imageSrc: '/images/products/amethyst-box.png',
    imageAlt: 'Keepsake box of amethyst crystals',
  },
  'glass-elephant': {
    description: 'A hand-finished glass elephant figurine with a gentle, luminous character.',
    sellingFast: true,
    imageSrc: '/images/products/glass-elephant.png',
    imageAlt: 'Glass elephant figurine',
  },
  'stained-glass-raven': {
    description:
      'A stained glass raven panel with rich colour — striking in a window or on a stand.',
    sellingFast: false,
    imageSrc: '/images/products/stained-glass-raven.png',
    imageAlt: 'Stained glass raven panel',
  },
  'crystal-frog-family': {
    description:
      'A charming set of crystal frogs in graduated sizes — playful and giftable.',
    sellingFast: true,
    imageSrc: '/images/products/crystal-frog-family.png',
    imageAlt: 'Set of crystal frog figurines',
  },
  'shrooms-bag': {
    description:
      'A cotton tote with a whimsical mushroom print — practical for market days and gifts.',
    sellingFast: false,
    imageSrc: '/images/products/shrooms-bag.png',
    imageAlt: 'Tote bag with mushroom print',
  },
};

export const catalogueProducts: Product[] = mockCatalogueProducts.map((base) => {
  const presentation = productPresentationById[base.id];
  if (!presentation) {
    throw new Error(`Missing web presentation for catalogue product: ${base.id}`);
  }

  return {
    id: base.id,
    name: base.name,
    pricePence: base.pricePence,
    priceLabel: formatGbp(base.pricePence),
    ...presentation,
  };
});

const productById = new Map(catalogueProducts.map((product) => [product.id, product]));

export function getProductById(productId: string): Product | undefined {
  return productById.get(productId);
}

export const productPriceById = Object.fromEntries(
  catalogueProducts.map((product) => [product.id, product.pricePence]),
) as Record<string, number>;
