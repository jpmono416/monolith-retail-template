'use client';

import Link from 'next/link';
import { businessInfo } from '@/content/business';
import { useBasket } from '@/components/basket/basket-provider';

export function SiteHeader() {
  const { itemCount } = useBasket();

  return (
    <header className="border-b">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-6 py-4 md:px-8">
        <Link href="/" className="font-semibold tracking-tight">
          {businessInfo.name}
        </Link>
        <nav className="flex items-center gap-4 text-sm">
          <Link href="/#catalogue" className="text-muted-foreground hover:text-foreground">
            Catalogue
          </Link>
          <Link href="/basket" className="font-medium">
            Basket{itemCount > 0 ? ` (${itemCount})` : ''}
          </Link>
        </nav>
      </div>
    </header>
  );
}
