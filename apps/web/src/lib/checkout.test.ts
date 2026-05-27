import { describe, expect, it } from 'vitest';
import { buildCreateMockOrderRequest } from './checkout';

describe('buildCreateMockOrderRequest', () => {
  it('maps basket lines to checkout payload', () => {
    const payload = buildCreateMockOrderRequest('shopper@example.com', [
      { productId: 'amethyst-pendant', quantity: 2 },
      { productId: 'lavender-aromatherapy-oil', quantity: 1 },
    ]);

    expect(payload).toEqual({
      email: 'shopper@example.com',
      items: [
        { productId: 'amethyst-pendant', quantity: 2 },
        { productId: 'lavender-aromatherapy-oil', quantity: 1 },
      ],
    });
  });
});
