import { businessInfo, openingHours } from '@/content/business';
import { featuredProducts } from '@/content/products';
import { reviewHighlights } from '@/content/reviews';

export default function HomePage() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-6 py-10 md:px-8 md:py-14">
      <section className="bg-card text-card-foreground rounded-2xl border p-8 md:p-12">
        <p className="text-muted-foreground text-sm tracking-wide uppercase">
          Independent local game shop
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">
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
              <li key={entry.day} className="flex items-center justify-between gap-4">
                <span className="text-muted-foreground">{entry.day}</span>
                <span className="font-medium">{entry.hours}</span>
              </li>
            ))}
          </ul>
        </article>
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        {featuredProducts.map((product) => (
          <article key={product.id} className="bg-card rounded-xl border p-5">
            <p className="text-muted-foreground text-sm">Featured product</p>
            <h3 className="mt-2 text-xl font-semibold tracking-tight">{product.name}</h3>
            <p className="text-muted-foreground mt-2 text-sm">{product.description}</p>
            <p className="mt-4 font-medium">{product.priceLabel}</p>
            {product.sellingFast ? (
              <p className="mt-2 text-sm font-medium text-orange-600">Selling fast 🔥</p>
            ) : null}
          </article>
        ))}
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
              className="h-72 w-full"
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
