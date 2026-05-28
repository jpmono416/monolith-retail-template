import { describe, expect, it } from 'vitest';
import { buildCreateMockOrderRequest } from './checkout';

describe('buildCreateMockOrderRequest', () => {
  it('maps basket lines to checkout payload', () => {
    const payload = buildCreateMockOrderRequest('shopper@example.com', [
      { productId: 'agate-star', quantity: 2 },
      { productId: 'glass-elephant', quantity: 1 },
    ]);

    expect(payload).toEqual({
      email: 'shopper@example.com',
      items: [
        { productId: 'agate-star', quantity: 2 },
        { productId: 'glass-elephant', quantity: 1 },
      ],
    });
  });
});
