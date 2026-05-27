'use client';

import { useState, type FormEvent } from 'react';
import { Button } from '@monolith/ui';
import type { MockOrderResponse } from '@monolith/types';
import { useBasket } from '@/components/basket/basket-provider';
import { buildCreateMockOrderRequest, createMockOrder } from '@/lib/checkout';

export function MockCheckoutForm() {
  const { lines, totalLabel, clearBasket } = useBasket();
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [completedOrder, setCompletedOrder] = useState<MockOrderResponse | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setIsSubmitting(true);

    const result = await createMockOrder(buildCreateMockOrderRequest(email, lines));

    setIsSubmitting(false);

    if (!result.ok) {
      setError(result.message);
      return;
    }

    setCompletedOrder(result.order);
  }

  function handleContinueShopping() {
    clearBasket();
    setCompletedOrder(null);
    setEmail('');
    setError(null);
  }

  if (completedOrder) {
    return (
      <div className="bg-card text-card-foreground rounded-xl border p-6">
        <p className="text-sm font-medium text-green-700">Mock checkout complete</p>
        <h2 className="mt-2 text-xl font-semibold">Order {completedOrder.orderId}</h2>
        <p className="text-muted-foreground mt-2 text-sm">
          A confirmation email has been sent to {completedOrder.email}. This demo does not process
          payment.
        </p>
        <p className="mt-4 font-medium">Total paid (mock): {completedOrder.totalLabel}</p>
        <Button className="mt-6 w-full sm:w-auto" onClick={handleContinueShopping}>
          Continue shopping
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-card text-card-foreground space-y-4 rounded-xl border p-6"
    >
      <div>
        <h2 className="text-xl font-semibold tracking-tight">Mock checkout</h2>
        <p className="text-muted-foreground mt-2 text-sm">
          Enter your email to place a demo order. No payment is taken — you will receive a mock
          confirmation email.
        </p>
      </div>

      <div>
        <label htmlFor="checkout-email" className="text-sm font-medium">
          Email address
        </label>
        <input
          id="checkout-email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="border-input bg-background mt-2 w-full rounded-md border px-3 py-2 text-sm"
          placeholder="you@example.com"
        />
      </div>

      <p className="text-sm">
        Order total: <span className="font-semibold">{totalLabel}</span>
      </p>

      {error ? (
        <p className="text-destructive text-sm" role="alert">
          {error}
        </p>
      ) : null}

      <Button
        type="submit"
        className="w-full sm:w-auto"
        disabled={isSubmitting || lines.length === 0}
      >
        {isSubmitting ? 'Placing mock order…' : 'Place mock order'}
      </Button>
    </form>
  );
}
