import { describe, expect, it } from 'vitest';
import {
  addToBasket,
  basketItemCount,
  basketTotalPence,
  formatGbp,
  setLineQuantity,
} from './basket';

describe('basket', () => {
  it('adds a new line and increments existing quantities', () => {
    const first = addToBasket([], 'dice', 1);
    const second = addToBasket(first, 'dice', 2);

    expect(first).toEqual([{ productId: 'dice', quantity: 1 }]);
    expect(second).toEqual([{ productId: 'dice', quantity: 3 }]);
  });

  it('updates quantity and removes line at zero', () => {
    const lines = [{ productId: 'dice', quantity: 2 }];
    expect(setLineQuantity(lines, 'dice', 4)).toEqual([{ productId: 'dice', quantity: 4 }]);
    expect(setLineQuantity(lines, 'dice', 0)).toEqual([]);
  });

  it('calculates item count and total in pence', () => {
    const lines = [
      { productId: 'dice', quantity: 2 },
      { productId: 'book', quantity: 1 },
    ];
    const prices = { dice: 1800, book: 1200 };

    expect(basketItemCount(lines)).toBe(3);
    expect(basketTotalPence(lines, prices)).toBe(4800);
    expect(formatGbp(4800)).toBe('£48.00');
  });
});
