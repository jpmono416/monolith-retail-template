import { BasketView } from '@/components/basket/basket-view';

export default function BasketPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6 sm:py-10 md:px-8 md:py-14">
      <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Your basket</h1>
      <p className="text-muted-foreground mt-2">
        Review quantities and totals before mock checkout.
      </p>
      <div className="mt-8">
        <BasketView />
      </div>
    </main>
  );
}
