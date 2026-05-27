'use client';

import Link from 'next/link';
import { businessInfo } from '@/content/business';
import { useBasket } from '@/components/basket/basket-provider';

export function SiteHeader() {
  const { itemCount } = useBasket();

  return (
    <header className="border-b">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:gap-4 sm:px-6 sm:py-4 md:px-8">
        <Link
          href="/"
          className="min-w-0 truncate font-semibold tracking-tight text-sm sm:text-base"
        >
          {businessInfo.name}
        </Link>
        <nav className="flex shrink-0 items-center gap-3 text-sm sm:gap-4">
          <Link
            href="/#catalogue"
            className="text-muted-foreground hover:text-foreground whitespace-nowrap"
          >
            Catalogue
          </Link>
          <Link href="/basket" className="font-medium whitespace-nowrap">
            Basket{itemCount > 0 ? ` (${itemCount})` : ''}
          </Link>
        </nav>
      </div>
    </header>
  );
}
