export type BasketLine = {
  productId: string;
  quantity: number;
};

export function addToBasket(
  lines: BasketLine[],
  productId: string,
  quantity = 1,
): BasketLine[] {
  const existing = lines.find((line) => line.productId === productId);
  if (existing) {
    return lines.map((line) =>
      line.productId === productId
        ? { ...line, quantity: line.quantity + quantity }
        : line,
    );
  }
  return [...lines, { productId, quantity }];
}

export function setLineQuantity(
  lines: BasketLine[],
  productId: string,
  quantity: number,
): BasketLine[] {
  if (quantity <= 0) {
    return lines.filter((line) => line.productId !== productId);
  }
  return lines.map((line) =>
    line.productId === productId ? { ...line, quantity } : line,
  );
}

export function basketItemCount(lines: BasketLine[]): number {
  return lines.reduce((total, line) => total + line.quantity, 0);
}

export function basketTotalPence(
  lines: BasketLine[],
  priceByProductId: Record<string, number>,
): number {
  return lines.reduce(
    (total, line) => total + line.quantity * (priceByProductId[line.productId] ?? 0),
    0,
  );
}

export function formatGbp(pence: number): string {
  return `£${(pence / 100).toFixed(2)}`;
}
