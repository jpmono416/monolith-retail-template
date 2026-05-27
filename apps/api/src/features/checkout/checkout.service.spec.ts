import { BadRequestException, InternalServerErrorException } from '@nestjs/common';
import { describe, expect, it, vi } from 'vitest';
import { CheckoutService } from './checkout.service';

describe('CheckoutService', () => {
  it('creates a mock order and sends emails', async () => {
    const sendOrderEmails = vi.fn().mockResolvedValue(undefined);
    const service = new CheckoutService({ sendOrderEmails } as never);

    const result = await service.createMockOrder({
      email: 'customer@example.com',
      items: [{ productId: 'amethyst-pendant', quantity: 2 }],
    });

    expect(result.email).toBe('customer@example.com');
    expect(result.itemCount).toBe(2);
    expect(result.totalPence).toBe(3600);
    expect(result.totalLabel).toBe('£36.00');
    expect(sendOrderEmails).toHaveBeenCalledTimes(1);
  });

  it('throws bad request for unknown product ids', async () => {
    const service = new CheckoutService({
      sendOrderEmails: vi.fn().mockResolvedValue(undefined),
    } as never);

    await expect(
      service.createMockOrder({
        email: 'customer@example.com',
        items: [{ productId: 'missing-product', quantity: 1 }],
      }),
    ).rejects.toBeInstanceOf(BadRequestException);
  });

  it('returns internal server error when email delivery fails', async () => {
    const service = new CheckoutService({
      sendOrderEmails: vi.fn().mockRejectedValue(new Error('smtp down')),
    } as never);

    await expect(
      service.createMockOrder({
        email: 'customer@example.com',
        items: [{ productId: 'amethyst-pendant', quantity: 1 }],
      }),
    ).rejects.toBeInstanceOf(InternalServerErrorException);
  });
});
