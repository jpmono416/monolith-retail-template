import { ProductCard } from '@/components/catalogue/product-card';
import { businessInfo, openingHours } from '@/content/business';
import { catalogueProducts } from '@/content/products';
import { reviewHighlights } from '@/content/reviews';

export default function HomePage() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-4 py-8 sm:gap-16 sm:px-6 sm:py-10 md:px-8 md:py-14">
      <section className="bg-card text-card-foreground rounded-2xl border p-6 sm:p-8 md:p-12">
        <p className="text-muted-foreground text-sm tracking-wide uppercase">
          Independent mystical gift shop · Shrewsbury
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight break-words sm:text-4xl md:text-5xl">
          {businessInfo.name}
        </h1>
        <p className="text-muted-foreground mt-4 text-lg">{businessInfo.tagline}</p>
        <p className="mt-4 max-w-3xl leading-relaxed">{businessInfo.description}</p>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <article className="bg-card text-card-foreground rounded-xl border p-6">
          <h2 className="text-2xl font-semibold tracking-tight">Visit us</h2>
          <p className="text-muted-foreground mt-3">
            {businessInfo.addressLine1}
            <br />
            {businessInfo.addressLine2}
          </p>
          <p className="mt-4 text-sm">
            <span className="font-medium">Phone:</span> {businessInfo.phone}
          </p>
          <p className="text-sm">
            <span className="font-medium">Email:</span> {businessInfo.email}
          </p>
        </article>

        <article className="bg-card text-card-foreground rounded-xl border p-6">
          <h2 className="text-2xl font-semibold tracking-tight">Opening hours</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {openingHours.map((entry) => (
              <li
                key={entry.day}
                className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between"
              >
                <span className="text-muted-foreground">{entry.day}</span>
                <span className="font-medium">{entry.hours}</span>
              </li>
            ))}
          </ul>
        </article>
      </section>

      <section id="catalogue" className="scroll-mt-20">
        <div className="mb-6">
          <h2 className="text-2xl font-semibold tracking-tight">Shop catalogue</h2>
          <p className="text-muted-foreground mt-2 max-w-2xl text-sm">
            Browse highlighted stock and add items to your basket. Quantities and totals update
            as you shop.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {catalogueProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <article className="bg-card text-card-foreground rounded-xl border p-6">
          <h2 className="text-2xl font-semibold tracking-tight">Find us on the map</h2>
          <div className="mt-4 overflow-hidden rounded-lg border">
            <iframe
              title="The Enchanted Labyrinth location map"
              src={businessInfo.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-56 w-full sm:h-72"
            />
          </div>
        </article>

        <article className="bg-card text-card-foreground rounded-xl border p-6">
          <h2 className="text-2xl font-semibold tracking-tight">What visitors say</h2>
          <ul className="mt-4 space-y-4">
            {reviewHighlights.map((review) => (
              <li key={review.author} className="rounded-lg border p-4">
                <p className="text-sm leading-relaxed">"{review.quote}"</p>
                <p className="text-muted-foreground mt-3 text-sm">
                  {review.author} - {review.rating}/5
                </p>
              </li>
            ))}
          </ul>
        </article>
      </section>
    </main>
  );
}
