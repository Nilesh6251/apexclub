"use client";

import React, { useState } from "react";
import { Instagram, Play } from "lucide-react";
import { filmsData, type FilmItem } from "@/data/films";
import { siteConfig } from "@/data/site";
import SectionHeading from "./SectionHeading";
import StudioImage from "./StudioImage";
import VideoModal from "./VideoModal";

export default function Films() {
  const [activeFilm, setActiveFilm] = useState<FilmItem | null>(null);

  return (
    <section id="films" className="section-pad">
      <div className="site-container">
        <SectionHeading
          eyebrow="Cinema & Reels"
          title="Watch our stories come alive"
          subtitle="Wedding films, pre-wedding love stories and highlight reels."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {filmsData.map((film) => (
            <button
              key={film.id}
              type="button"
              onClick={() => setActiveFilm(film)}
              aria-label={`Play film: ${film.title}`}
              className="studio-card group overflow-hidden text-left transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-black">
                <StudioImage
                  src={film.thumbnail}
                  alt={film.alt}
                  width={film.width}
                  height={film.height}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-black/25 transition group-hover:bg-black/35"
                />

                {/* Play button */}
                <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-brand-red text-white shadow-xl transition-transform duration-300 group-hover:scale-110">
                  <Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true" />
                </span>

                <span className="absolute bottom-3 right-3 rounded-full bg-black/70 px-3 py-1 text-xs font-medium text-white">
                  {film.duration}
                </span>
              </div>

              <div className="p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-red">
                  {film.category}
                </p>
                <h3 className="mt-1 font-serif text-xl font-semibold text-brand-ink sm:text-2xl">
                  {film.title}
                </h3>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href={siteConfig.social.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary text-sm"
          >
            <Play className="h-4 w-4 fill-current" aria-hidden="true" />
            Watch more on YouTube
          </a>
          <a
            href={siteConfig.social.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline text-sm"
          >
            <Instagram className="h-4 w-4 text-brand-red" aria-hidden="true" />
            Follow on Instagram
          </a>
        </div>
      </div>

      <VideoModal film={activeFilm} onClose={() => setActiveFilm(null)} />
    </section>
  );
}
