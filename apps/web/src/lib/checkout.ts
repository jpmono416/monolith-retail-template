import type {
  CreateMockOrderRequest,
  MockOrderItemInput,
  MockOrderResponse,
} from '@monolith/types';
import type { BasketLine } from '@/lib/basket';

function getClientApiUrl(): string {
  return process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001';
}

export function buildCreateMockOrderRequest(
  email: string,
  lines: BasketLine[],
): CreateMockOrderRequest {
  return {
    email,
    items: lines.map(
      (line): MockOrderItemInput => ({
        productId: line.productId,
        quantity: line.quantity,
      }),
    ),
  };
}

export type CreateMockOrderResult =
  | { ok: true; order: MockOrderResponse }
  | { ok: false; message: string };

export async function createMockOrder(
  payload: CreateMockOrderRequest,
): Promise<CreateMockOrderResult> {
  try {
    const response = await fetch(`${getClientApiUrl()}/api/checkout/mock-order`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const body = (await response.json().catch(() => null)) as { message?: string | string[] } | null;
      const message = body?.message;
      if (Array.isArray(message)) {
        return { ok: false, message: message.join(', ') };
      }
      if (typeof message === 'string' && message.length > 0) {
        return { ok: false, message };
      }
      return { ok: false, message: 'Checkout failed. Please try again.' };
    }

    const order = (await response.json()) as MockOrderResponse;
    return { ok: true, order };
  } catch {
    return { ok: false, message: 'Unable to reach checkout service. Please try again.' };
  }
}
