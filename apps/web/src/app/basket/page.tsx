import { BasketView } from '@/components/basket/basket-view';

export default function BasketPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-10 md:px-8 md:py-14">
      <h1 className="text-3xl font-semibold tracking-tight">Your basket</h1>
      <p className="text-muted-foreground mt-2">
        Review quantities and totals before mock checkout.
      </p>
      <div className="mt-8">
        <BasketView />
      </div>
    </main>
  );
}
