import { mockCatalogueProducts } from '@monolith/types';

export type MockProduct = {
  id: string;
  name: string;
  pricePence: number;
};

export const mockProducts: MockProduct[] = [...mockCatalogueProducts];

export const mockProductsById = new Map(
  mockProducts.map((product) => [product.id, product] as const),
);
