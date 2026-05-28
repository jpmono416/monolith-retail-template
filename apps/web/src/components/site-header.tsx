'use client';

import Link from 'next/link';
import { businessInfo } from '@/content/business';
import { useBasket } from '@/components/basket/basket-provider';

export function SiteHeader() {
  const { itemCount } = useBasket();

  return (
    <header className="bg-background/90 sticky top-0 z-50 border-b border-border/60 backdrop-blur-sm">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-3 px-4 py-3 sm:gap-4 sm:px-6 sm:py-4">
        <Link href="/" className="font-serif min-w-0 truncate text-base tracking-tight sm:text-lg">
          {businessInfo.name}
        </Link>
        <nav className="flex shrink-0 items-center gap-4 text-sm sm:gap-5">
          <Link
            href="/#catalogue"
            className="text-muted-foreground hover:text-foreground transition-colors whitespace-nowrap"
          >
            Catalogue
          </Link>
          <Link
            href="/#visit"
            className="text-muted-foreground hover:text-foreground transition-colors whitespace-nowrap"
          >
            Visit
          </Link>
          <Link
            href="/basket"
            className="text-primary-foreground bg-primary hover:bg-primary/90 rounded-md px-3 py-1.5 font-medium whitespace-nowrap transition-colors"
          >
            Basket{itemCount > 0 ? ` (${itemCount})` : ''}
          </Link>
        </nav>
      </div>
    </header>
  );
}
