"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight, ExternalLink, Star } from "lucide-react";
import { reviewsData } from "@/data/reviews";
import { siteConfig } from "@/data/site";
import SectionHeading from "./SectionHeading";

export default function Reviews() {
  const [page, setPage] = useState(0);
  const perPage = 3;
  const totalPages = Math.ceil(reviewsData.length / perPage);
  const visibleReviews = reviewsData.slice(
    page * perPage,
    page * perPage + perPage
  );

  return (
    <section id="reviews" className="section-pad">
      <div className="site-container">
        <SectionHeading
          eyebrow="Client Words"
          title="Love from our clients"
        />

        {/* Rating summary */}
        <div className="mx-auto mt-8 flex max-w-2xl flex-col items-center rounded-2xl border border-brand-border bg-brand-surface p-6 text-center shadow-sm sm:flex-row sm:justify-between sm:text-left">
          <div>
            <p className="font-serif text-5xl font-bold leading-none text-brand-red sm:text-6xl">
              {siteConfig.rating.score}
            </p>
            <div
              className="mt-2 flex items-center justify-center gap-1 text-amber-500 sm:justify-start"
              aria-label={`${siteConfig.rating.score} out of 5 stars`}
            >
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className="h-5 w-5 fill-current"
                  aria-hidden="true"
                />
              ))}
            </div>
          </div>

          <div className="mt-4 space-y-1 sm:mt-0 sm:text-right">
            <p className="text-lg font-semibold text-brand-ink">
              {siteConfig.rating.totalReviews} Google reviews
            </p>
            <p className="text-sm text-brand-muted">
              {siteConfig.rating.fiveStarCount} 5-star reviews from happy
              families
            </p>
          </div>
        </div>

        {/* Review cards */}
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {visibleReviews.map((review) => (
            <article
              key={review.id}
              className="studio-card flex flex-col justify-between p-6"
            >
              <div>
                <div
                  className="flex items-center gap-1 text-amber-500"
                  aria-label={`${review.rating} stars`}
                >
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-4 w-4 fill-current"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-brand-ink">
                  &ldquo;{review.text}&rdquo;
                </p>
              </div>

              <div className="mt-5 border-t border-brand-border pt-4">
                <p className="font-serif text-lg font-semibold text-brand-ink">
                  {review.name}
                </p>
                <p className="text-xs text-brand-muted">
                  {review.service} · {review.date}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Carousel controls */}
        {totalPages > 1 && (
          <div className="mt-6 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setPage((p) => (p - 1 + totalPages) % totalPages)}
              aria-label="Previous reviews"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-brand-border bg-brand-surface text-brand-ink transition hover:border-brand-red hover:text-brand-red"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <span className="text-xs font-medium text-brand-muted">
              {page + 1} / {totalPages}
            </span>
            <button
              type="button"
              onClick={() => setPage((p) => (p + 1) % totalPages)}
              aria-label="Next reviews"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-brand-border bg-brand-surface text-brand-ink transition hover:border-brand-red hover:text-brand-red"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}

        {/* Google Review CTAs */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href={siteConfig.social.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline text-sm"
          >
            See all reviews on Google
            <ExternalLink className="h-4 w-4 text-brand-red" aria-hidden="true" />
          </a>
          <a
            href={siteConfig.social.googleReviewWriteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary text-sm"
          >
            ★ Review us on Google
          </a>
        </div>
      </div>
    </section>
  );
}
