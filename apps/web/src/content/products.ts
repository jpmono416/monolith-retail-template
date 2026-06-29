import { mockCatalogueProducts } from '@monolith/types';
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

const productPresentationById: Record<string, ProductPresentation> = {
  'ceramic-mug': {
    description:
      'A handcrafted stoneware mug with a glazed finish in soft earthy colours. Each one has slight variations, making every piece unique.',
    sellingFast: true,
    imageSrc: '/images/products/product-mug.png',
    imageAlt: 'Handmade ceramic mug with a glazed earthy finish',
  },
  'soy-candle': {
    description:
      'A hand-poured candle in a reusable glass jar with natural fragrances such as lavender, cedarwood or vanilla.',
    sellingFast: true,
    imageSrc: '/images/products/product-candle.png',
    imageAlt: 'Scented soy candle in a reusable glass jar',
  },
  'serving-board': {
    description:
      'A solid oak serving board with rounded edges, suitable for entertaining or everyday kitchen use.',
    sellingFast: false,
    imageSrc: '/images/products/product-board.png',
    imageAlt: 'Solid oak wooden serving board with rounded edges',
  },
  'wool-scarf': {
    description:
      'A warm knitted scarf made from soft wool in neutral seasonal colours with a simple timeless pattern.',
    sellingFast: true,
    imageSrc: '/images/products/product-scarf.png',
    imageAlt: 'Knitted wool scarf in neutral seasonal colours',
  },
  'artisan-notebook': {
    description:
      'A fabric-bound notebook with recycled paper pages, designed for journalling, sketching or everyday notes.',
    sellingFast: false,
    imageSrc: '/images/products/product-notebook.png',
    imageAlt: 'Fabric-bound artisan notebook with recycled paper pages',
  },
  'house-plant': {
    description:
      'A healthy potted house plant presented in a minimalist ceramic pot, ideal for brightening homes or workspaces.',
    sellingFast: true,
    imageSrc: '/images/products/product-plant.png',
    imageAlt: 'Indoor house plant in a minimalist ceramic pot',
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
