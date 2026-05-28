'use client';

import { useCallback, useEffect, useState } from 'react';
import { reviewHighlights } from '@/content/reviews';

const ROTATION_MS = 8000;

export function ReviewCarousel() {
  const hasReviews = reviewHighlights.length > 0;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const goToNext = useCallback(() => {
    if (!hasReviews) {
      return;
    }

    setActiveIndex((current) => (current + 1) % reviewHighlights.length);
  }, [hasReviews]);

  useEffect(() => {
    if (isPaused || !hasReviews) {
      return;
    }

    const timer = window.setInterval(goToNext, ROTATION_MS);
    return () => window.clearInterval(timer);
  }, [goToNext, hasReviews, isPaused]);

  const activeReview = hasReviews ? (reviewHighlights[activeIndex] ?? reviewHighlights[0]) : null;

  return (
    <section
      aria-label="Customer reviews"
      className="bg-card/60 rounded-2xl border border-border/60 p-6 sm:p-8"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsPaused(false);
        }
      }}
    >
      <h2 className="text-2xl sm:text-3xl">What visitors say</h2>
      <div className="relative mt-6 min-h-[11rem]">
        {reviewHighlights.map((review, index) => (
          <article
            key={review.author}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              index === activeIndex ? 'opacity-100' : 'pointer-events-none opacity-0'
            }`}
            aria-hidden={index !== activeIndex}
          >
            <blockquote className="text-lg leading-relaxed sm:text-xl">
              &ldquo;{review.quote}&rdquo;
            </blockquote>
            <footer className="text-muted-foreground mt-6 text-sm">
              <cite className="not-italic font-medium text-foreground">{review.author}</cite>
              <span className="mx-2" aria-hidden>
                ·
              </span>
              <span>{review.rating} out of 5</span>
            </footer>
          </article>
        ))}
      </div>
      {!hasReviews ? (
        <p className="text-muted-foreground">No reviews available yet.</p>
      ) : null}
      <div className="mt-6 flex items-center gap-2" role="tablist" aria-label="Review slides">
        {reviewHighlights.map((review, index) => (
          <button
            key={review.author}
            type="button"
            role="tab"
            aria-selected={index === activeIndex}
            aria-label={`Show review from ${review.author}`}
            className={`h-2 w-2 rounded-full transition-colors ${
              index === activeIndex ? 'bg-primary' : 'bg-muted-foreground/40'
            }`}
            onClick={() => {
              setActiveIndex(index);
              setIsPaused(true);
            }}
          />
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        {activeReview ? `Review by ${activeReview.author}` : 'No review available'}
      </p>
    </section>
  );
}
