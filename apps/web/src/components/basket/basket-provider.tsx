'use client';

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { getProductById, productPriceById, type Product } from '@/content/products';
import {
  addToBasket,
  basketItemCount,
  basketTotalPence,
  formatGbp,
  setLineQuantity,
  type BasketLine,
} from '@/lib/basket';

type BasketContextValue = {
  lines: BasketLine[];
  itemCount: number;
  totalPence: number;
  totalLabel: string;
  resolvedLines: Array<{ product: Product; quantity: number; lineTotalPence: number }>;
  addProduct: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearBasket: () => void;
};

const BasketContext = createContext<BasketContextValue | null>(null);

export function BasketProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<BasketLine[]>([]);

  const addProduct = useCallback((productId: string) => {
    setLines((current) => addToBasket(current, productId));
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    setLines((current) => setLineQuantity(current, productId, quantity));
  }, []);

  const clearBasket = useCallback(() => {
    setLines([]);
  }, []);

  const value = useMemo<BasketContextValue>(() => {
    const resolvedLines = lines
      .map((line) => {
        const product = getProductById(line.productId);
        if (!product) {
          return null;
        }
        return {
          product,
          quantity: line.quantity,
          lineTotalPence: product.pricePence * line.quantity,
        };
      })
      .filter((line): line is NonNullable<typeof line> => line !== null);

    const totalPence = basketTotalPence(lines, productPriceById);

    return {
      lines,
      itemCount: basketItemCount(lines),
      totalPence,
      totalLabel: formatGbp(totalPence),
      resolvedLines,
      addProduct,
      updateQuantity,
      clearBasket,
    };
  }, [addProduct, clearBasket, lines, updateQuantity]);

  return <BasketContext.Provider value={value}>{children}</BasketContext.Provider>;
}

export function useBasket(): BasketContextValue {
  const context = useContext(BasketContext);
  if (!context) {
    throw new Error('useBasket must be used within BasketProvider');
  }
  return context;
}
