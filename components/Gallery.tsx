"use client";

import React, { useMemo, useState } from "react";
import { Instagram, Plus } from "lucide-react";
import {
  galleryCategories,
  galleryData,
  type GalleryCategory,
} from "@/data/gallery";
import { siteConfig } from "@/data/site";
import Lightbox from "./Lightbox";
import SectionHeading from "./SectionHeading";
import StudioImage from "./StudioImage";

const INITIAL_COUNT = 12;

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | GalleryCategory
  >("All");
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    if (selectedCategory === "All") return galleryData;
    return galleryData.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const visibleItems = filteredItems.slice(0, visibleCount);
  const hasMore = visibleCount < filteredItems.length;

  const handleCategoryChange = (cat: "All" | GalleryCategory) => {
    setSelectedCategory(cat);
    setVisibleCount(INITIAL_COUNT);
    setLightboxIndex(null);
  };

  return (
    <section id="gallery" className="section-pad">
      <div className="site-container">
        <SectionHeading
          eyebrow="Portfolio"
          title="Our photo gallery"
          subtitle="A few frames from the weddings, shoots and little moments we've been lucky to capture."
        />

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter gallery by category"
          className="mt-8 flex flex-wrap justify-center gap-2.5"
        >
          {galleryCategories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleCategoryChange(category)}
                className={`rounded-full px-5 py-2 text-sm font-medium transition ${
                  active
                    ? "bg-brand-red text-white shadow-sm"
                    : "border border-brand-border bg-brand-surface text-brand-ink hover:border-brand-red hover:text-brand-red"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* CSS Columns Masonry Grid */}
        <div className="mt-10 columns-2 gap-4 sm:columns-3 lg:columns-4">
          {visibleItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              aria-label={`Open ${item.alt} in lightbox`}
              className="group relative mb-4 block w-full break-inside-avoid overflow-hidden rounded-2xl border border-brand-border bg-brand-tinted text-left focus-visible:outline-none"
            >
              <StudioImage
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                loading="lazy"
                className="h-auto w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/70 via-black/15 to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                <span className="rounded-full bg-brand-red px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
                  {item.category}
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Load More & Instagram buttons */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          {hasMore && (
            <button
              type="button"
              onClick={() => setVisibleCount((c) => c + 12)}
              className="btn-primary text-sm"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              Load more
            </button>
          )}
          <a
            href={siteConfig.social.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline text-sm"
          >
            <Instagram className="h-4 w-4 text-brand-red" aria-hidden="true" />
            See more on Instagram
          </a>
        </div>
      </div>

      <Lightbox
        items={filteredItems}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onPrev={() =>
          setLightboxIndex((idx) =>
            idx === null
              ? 0
              : (idx - 1 + filteredItems.length) % filteredItems.length
          )
        }
        onNext={() =>
          setLightboxIndex((idx) =>
            idx === null ? 0 : (idx + 1) % filteredItems.length
          )
        }
      />
    </section>
  );
}
