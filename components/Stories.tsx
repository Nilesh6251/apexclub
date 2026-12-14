"use client";

import React, { useState } from "react";
import { storiesData, type StoryItem } from "@/data/stories";
import SectionHeading from "./SectionHeading";
import StoryModal, { type CardOriginRect } from "./StoryModal";
import StudioImage from "./StudioImage";

export default function Stories() {
  const [selectedStory, setSelectedStory] = useState<StoryItem | null>(null);
  const [originRect, setOriginRect] = useState<CardOriginRect | null>(null);

  const handleCardClick = (
    story: StoryItem,
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setOriginRect({
      left: rect.left,
      top: rect.top,
      width: rect.width,
      height: rect.height,
    });
    setSelectedStory(story);
  };

  return (
    <section id="stories" className="section-pad bg-brand-tinted">
      <div className="site-container">
        <SectionHeading
          eyebrow="Featured Couples"
          title="Stories we've told"
          subtitle="Every couple has a story. Tap a card to open their album."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {storiesData.map((story) => (
            <button
              key={story.name}
              type="button"
              onClick={(e) => handleCardClick(story, e)}
              aria-label={`Open album for ${story.name}`}
              className="group relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-brand-border bg-brand-surface text-left shadow-md transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-none"
            >
              <StudioImage
                src={story.cover}
                alt={`${story.name} — ${story.place}`}
                width={800}
                height={1000}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <span className="inline-block rounded-full bg-brand-red px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
                  {story.tag}
                </span>
                <h3 className="mt-2.5 font-serif text-[1.7rem] font-semibold leading-tight text-white">
                  {story.name}
                </h3>
                <p className="mt-1 text-xs text-white/80">{story.place}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      <StoryModal
        story={selectedStory}
        originRect={originRect}
        onClose={() => {
          setSelectedStory(null);
          setOriginRect(null);
        }}
      />
    </section>
  );
}
