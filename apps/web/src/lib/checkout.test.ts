import { describe, expect, it } from 'vitest';
import { buildCreateMockOrderRequest } from './checkout';

describe('buildCreateMockOrderRequest', () => {
  it('maps basket lines to checkout payload', () => {
    const payload = buildCreateMockOrderRequest('shopper@example.com', [
      { productId: 'ceramic-mug', quantity: 2 },
      { productId: 'soy-candle', quantity: 1 },
    ]);

    expect(payload).toEqual({
      email: 'shopper@example.com',
      items: [
        { productId: 'ceramic-mug', quantity: 2 },
        { productId: 'soy-candle', quantity: 1 },
      ],
    });
  });
});
