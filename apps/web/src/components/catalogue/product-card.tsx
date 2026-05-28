'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Button } from '@monolith/ui';
import type { Product } from '@/content/products';
import { useBasket } from '@/components/basket/basket-provider';

export function ProductCard({ product }: { product: Product }) {
  const { addProduct } = useBasket();
  const [isRecentlyAdded, setIsRecentlyAdded] = useState(false);
  const highlightTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (highlightTimeoutRef.current) {
        clearTimeout(highlightTimeoutRef.current);
      }
    };
  }, []);

  function handleAddToBasket() {
    addProduct(product.id);
    setIsRecentlyAdded(true);

    if (highlightTimeoutRef.current) {
      clearTimeout(highlightTimeoutRef.current);
    }

    highlightTimeoutRef.current = setTimeout(() => {
      setIsRecentlyAdded(false);
      highlightTimeoutRef.current = null;
    }, 700);
  }

  return (
    <article
      className={`group bg-card/50 flex h-full flex-col overflow-hidden rounded-xl border border-border/50 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/25 ${
        isRecentlyAdded ? 'ring-2 ring-primary/70 bg-primary/10 shadow-lg shadow-primary/20' : ''
      }`}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-muted/30">
        <Image
          src={product.imageSrc}
          alt={product.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-xl leading-snug sm:text-2xl">{product.name}</h3>
        <p className="text-muted-foreground mt-2 flex-1 text-sm leading-relaxed">
          {product.description}
        </p>
        <p className="mt-4 text-base font-medium tracking-wide">{product.priceLabel}</p>
        {product.sellingFast ? (
          <p className="text-accent mt-2 text-sm font-medium">Selling fast</p>
        ) : null}
        <Button
          className="mt-5 w-full cursor-pointer transition-colors"
          variant="default"
          onClick={handleAddToBasket}
        >
          Add to basket
        </Button>
      </div>
    </article>
  );
}
