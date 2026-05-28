import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@monolith/ui';
import { businessInfo } from '@/content/business';

export function HeroSection() {
  return (
    <section className="relative -mx-4 overflow-hidden sm:-mx-6 md:-mx-8">
      <div className="relative min-h-[min(72vh,42rem)] sm:min-h-[min(78vh,46rem)]">
        <Image
          src={businessInfo.heroImageSrc}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-background via-background/75 to-background/25"
          aria-hidden
        />
        <div className="relative mx-auto flex min-h-[min(72vh,42rem)] max-w-4xl flex-col justify-end px-6 py-16 sm:min-h-[min(78vh,46rem)] sm:px-10 sm:py-20 md:py-24">
          <h1 className="text-4xl leading-tight sm:text-5xl md:text-6xl">{businessInfo.name}</h1>
          <p className="text-muted-foreground mt-4 max-w-xl text-lg leading-relaxed sm:text-xl">
            {businessInfo.heroTagline}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button asChild size="lg" className="w-full sm:w-auto">
              <Link href="/#catalogue">Browse the shop</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="w-full sm:w-auto">
              <Link href="/#visit">Plan your visit</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
