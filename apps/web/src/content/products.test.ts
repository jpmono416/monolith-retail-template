import { mockCatalogueProducts } from '@monolith/types';
import { describe, expect, it } from 'vitest';
import { catalogueProducts } from './products';

describe('catalogueProducts', () => {
  it('stays aligned with the shared mock catalogue used at checkout', () => {
    const catalogueIds = catalogueProducts.map((product) => product.id).sort();
    const sharedIds = mockCatalogueProducts.map((product) => product.id).sort();
    expect(catalogueIds).toEqual(sharedIds);
  });
});
