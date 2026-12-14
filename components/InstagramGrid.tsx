"use client";

import React, { useState } from "react";
import { ArrowUpRight, ExternalLink, Instagram, Play } from "lucide-react";
import { reelsData, type ReelItem } from "@/data/reels";
import { siteConfig } from "@/data/site";
import Modal from "./Modal";
import SectionHeading from "./SectionHeading";
import StudioImage from "./StudioImage";

export default function InstagramGrid() {
  const [activeReel, setActiveReel] = useState<ReelItem | null>(null);

  return (
    <section id="instagram" className="section-pad bg-brand-tinted">
      <div className="site-container">
        <SectionHeading
          eyebrow="Social Journal"
          title={`Follow @${siteConfig.social.instagramHandle}`}
          subtitle="Behind the scenes, latest shoots and reels, straight from Instagram."
        />

        {/* 6-tile grid (5 reels + 1 "See more on Instagram ↗" tile) */}
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {reelsData.map((reel) => (
            <button
              key={reel.id}
              type="button"
              onClick={() => setActiveReel(reel)}
              aria-label={`Play Instagram reel: ${reel.label}`}
              className="group relative aspect-square overflow-hidden rounded-xl border border-brand-border bg-brand-surface text-left shadow-sm focus-visible:outline-none"
            >
              <StudioImage
                src={reel.thumb}
                alt={`${reel.label} on Instagram`}
                width={600}
                height={600}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
              />

              {/* Centered red circle play icon */}
              <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-brand-red text-white shadow-lg transition-transform duration-300 group-hover:scale-110">
                <Play className="ml-0.5 h-4 w-4 fill-current" aria-hidden="true" />
              </span>

              {/* Bottom label */}
              <span className="absolute inset-x-0 bottom-0 p-2.5 text-xs font-medium text-white">
                {reel.label}
              </span>
            </button>
          ))}

          {/* 6th tile: See more on Instagram ↗ */}
          <a
            href={siteConfig.social.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="See more reels on Instagram"
            className="group flex aspect-square flex-col items-center justify-center rounded-xl border border-brand-border bg-gradient-to-br from-[#fdeceb] via-[#f6c4c2] to-[#e0242b] p-4 text-center text-white shadow-sm transition-transform duration-300 hover:-translate-y-0.5"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
              <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
            </div>
            <span className="mt-3 font-serif text-lg font-semibold leading-snug">
              See more on Instagram ↗
            </span>
          </a>
        </div>

        {/* Centered Follow on Instagram button */}
        <div className="mt-10 flex justify-center">
          <a
            href={siteConfig.social.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary text-sm"
          >
            <Instagram className="h-4 w-4" aria-hidden="true" />
            Follow on Instagram
          </a>
        </div>
      </div>

      {/* Reel embed modal (unmounts iframe immediately on close) */}
      <Modal
        isOpen={Boolean(activeReel)}
        onClose={() => setActiveReel(null)}
        ariaLabel={activeReel ? `${activeReel.label} Instagram reel` : "Instagram reel"}
        maxWidthClass="max-w-lg"
        darkOverlay
      >
        {activeReel && (
          <div className="p-4 sm:p-6">
            <div className="mb-3 pr-10">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-red">
                @{siteConfig.social.instagramHandle}
              </p>
              <h3 className="font-serif text-xl font-semibold text-brand-ink">
                {activeReel.label}
              </h3>
            </div>

            <div className="overflow-hidden rounded-xl border border-brand-border bg-black">
              <iframe
                src={`https://www.instagram.com/reel/${activeReel.id}/embed`}
                title={activeReel.label}
                loading="lazy"
                allowFullScreen
                className="w-full border-0 rounded-xl"
                style={{ height: "min(70vh, 600px)" }}
              />
            </div>

            <div className="mt-4 flex justify-center">
              <a
                href={`https://www.instagram.com/reel/${activeReel.id}/`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-sm"
              >
                Open on Instagram
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
