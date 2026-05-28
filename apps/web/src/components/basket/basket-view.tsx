'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@monolith/ui';
import { useBasket } from '@/components/basket/basket-provider';
import { MockCheckoutForm } from '@/components/checkout/mock-checkout-form';
import { formatGbp } from '@/lib/basket';

export function BasketView() {
  const { resolvedLines, totalLabel, updateQuantity, itemCount } = useBasket();

  if (resolvedLines.length === 0) {
    return (
      <div className="bg-card text-card-foreground rounded-xl border p-8 text-center">
        <p className="text-lg font-medium">Your basket is empty</p>
        <p className="text-muted-foreground mt-2 text-sm">
          Browse the catalogue and add items to continue.
        </p>
        <Button asChild className="mt-6">
          <Link href="/#catalogue">Browse catalogue</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <ul className="space-y-4">
        {resolvedLines.map(({ product, quantity, lineTotalPence }) => (
          <li
            key={product.id}
            className="bg-card text-card-foreground flex flex-col gap-4 rounded-xl border p-5 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex min-w-0 flex-1 items-start gap-4">
              <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-md bg-muted/30 sm:h-20 sm:w-24">
                <Image
                  src={product.imageSrc}
                  alt={product.imageAlt}
                  fill
                  sizes="96px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0">
                <h2 className="text-lg font-semibold leading-snug">{product.name}</h2>
                <p className="text-muted-foreground text-sm">{product.priceLabel} each</p>
                <p className="mt-2 font-medium">{formatGbp(lineTotalPence)}</p>
              </div>
            </div>
            <div className="flex w-full items-center justify-center gap-2 sm:w-auto sm:justify-start">
              <Button
                variant="outline"
                size="icon"
                aria-label={`Decrease quantity of ${product.name}`}
                onClick={() => updateQuantity(product.id, quantity - 1)}
              >
                −
              </Button>
              <span className="min-w-8 text-center font-medium" aria-live="polite">
                {quantity}
              </span>
              <Button
                variant="outline"
                size="icon"
                aria-label={`Increase quantity of ${product.name}`}
                onClick={() => updateQuantity(product.id, quantity + 1)}
              >
                +
              </Button>
            </div>
          </li>
        ))}
      </ul>

      <div className="bg-card text-card-foreground rounded-xl border p-6">
        <p className="text-muted-foreground text-sm">Basket summary</p>
        <p className="mt-2 text-2xl font-semibold">{totalLabel}</p>
        <p className="text-muted-foreground mt-1 text-sm">
          {itemCount} {itemCount === 1 ? 'item' : 'items'}
        </p>
      </div>

      <MockCheckoutForm />
    </div>
  );
}
