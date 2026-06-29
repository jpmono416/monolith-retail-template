import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest';
import { CheckoutEmailService } from './checkout-email.service';

const orderFixture = {
  orderId: 'MOCK-1',
  email: 'customer@example.com',
  itemCount: 1,
  totalPence: 2200,
  totalLabel: '£22.00',
  items: [
    {
      productId: 'ceramic-mug',
      name: 'Handmade Ceramic Mug',
      quantity: 1,
      unitPricePence: 2200,
      lineTotalPence: 2200,
    },
  ],
};

describe('CheckoutEmailService', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('sends customer and store emails via Resend API', async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true });
    vi.stubGlobal('fetch', fetchMock);

    const service = new CheckoutEmailService({
      get: (key: string) => {
        if (key === 'mailFrom') return 'Your local shop <orders@yourbusiness.com>';
        if (key === 'storeOrderEmail') return 'store@example.com';
        if (key === 'resendApiKey') return 're_test_123';
        return undefined;
      },
    } as never);

    await service.sendOrderEmails(orderFixture);

    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(fetchMock).toHaveBeenNthCalledWith(
      1,
      'https://api.resend.com/emails',
      expect.objectContaining({
        method: 'POST',
        headers: expect.objectContaining({
          Authorization: 'Bearer re_test_123',
        }),
      }),
    );
  });

  it('throws when Resend API returns non-success status', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 500 }));

    const service = new CheckoutEmailService({
      get: (key: string) => {
        if (key === 'mailFrom') return 'Your local shop <orders@yourbusiness.com>';
        if (key === 'storeOrderEmail') return 'store@example.com';
        if (key === 'resendApiKey') return 're_test_123';
        return undefined;
      },
    } as never);

    await expect(service.sendOrderEmails(orderFixture)).rejects.toThrow(
      'Resend API request failed with status 500',
    );
  });
});
