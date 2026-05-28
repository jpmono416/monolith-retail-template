import { ProductCard } from '@/components/catalogue/product-card';
import { HeroSection } from '@/components/home/hero-section';
import { ReviewCarousel } from '@/components/home/review-carousel';
import { VisitSection } from '@/components/home/visit-section';
import { catalogueProducts } from '@/content/products';

export default function HomePage() {
  return (
    <>
      <HeroSection />

      <main className="mx-auto flex w-full max-w-5xl flex-col gap-20 px-4 py-16 sm:gap-24 sm:px-6 sm:py-20 md:px-8 md:py-24">
        <section id="catalogue" className="scroll-mt-24">
          <div className="mb-10 max-w-2xl">
            <h2 className="text-2xl sm:text-3xl">Shop catalogue</h2>
            <p className="text-muted-foreground mt-3 leading-relaxed">
              A curated selection from the shop floor — add items to your basket and checkout when
              you are ready.
            </p>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {catalogueProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        <ReviewCarousel />

        <VisitSection />
      </main>
    </>
  );
}
