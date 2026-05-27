'use client';

import type { ReactNode } from 'react';
import { BasketProvider } from '@/components/basket/basket-provider';
import { SiteHeader } from '@/components/site-header';

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <BasketProvider>
      <SiteHeader />
      {children}
    </BasketProvider>
  );
}
