'use client';

import { Button } from '@monolith/ui';
import type { Product } from '@/content/products';
import { useBasket } from '@/components/basket/basket-provider';

export function ProductCard({ product }: { product: Product }) {
  const { addProduct } = useBasket();

  return (
    <article className="bg-card flex h-full flex-col rounded-xl border p-5">
      <p className="text-muted-foreground text-sm">Catalogue</p>
      <h3 className="mt-2 text-xl font-semibold tracking-tight">{product.name}</h3>
      <p className="text-muted-foreground mt-2 flex-1 text-sm">{product.description}</p>
      <p className="mt-4 font-medium">{product.priceLabel}</p>
      {product.sellingFast ? (
        <p className="mt-2 text-sm font-medium text-orange-600">Selling fast 🔥</p>
      ) : null}
      <Button className="mt-4 w-full" onClick={() => addProduct(product.id)}>
        Add to basket
      </Button>
    </article>
  );
}
