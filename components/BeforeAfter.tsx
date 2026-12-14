"use client";

import React, { useCallback, useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";
import { siteConfig, USE_PLACEHOLDERS } from "@/data/site";
import SectionHeading from "./SectionHeading";
import StudioImage from "./StudioImage";

export default function BeforeAfter() {
  const pairs = siteConfig.beforeAfterPairs;
  const [activeId, setActiveId] = useState(pairs[0].id);
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const activePair = pairs.find((p) => p.id === activeId) ?? pairs[0];

  const updatePositionFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(2, Math.min(98, Math.round(pct))));
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setPosition((p) => Math.max(2, p - 4));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setPosition((p) => Math.min(98, p + 4));
    } else if (e.key === "Home") {
      e.preventDefault();
      setPosition(5);
    } else if (e.key === "End") {
      e.preventDefault();
      setPosition(95);
    }
  };

  return (
    <section id="before-after" className="section-pad bg-brand-tinted">
      <div className="site-container">
        <SectionHeading
          eyebrow="Signature editing"
          title="Before & after"
          subtitle="Drag the slider to see how editing brings a photo to life."
        />

        {/* Tabs */}
        <div
          role="tablist"
          aria-label="Before and after categories"
          className="mt-8 flex flex-wrap justify-center gap-2.5"
        >
          {pairs.map((pair) => {
            const selected = pair.id === activePair.id;
            return (
              <button
                key={pair.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => {
                  setActiveId(pair.id);
                  setPosition(50);
                }}
                className={`rounded-full px-5 py-2 text-sm font-medium transition ${
                  selected
                    ? "bg-brand-red text-white shadow-sm"
                    : "border border-brand-border bg-brand-surface text-brand-ink hover:border-brand-red hover:text-brand-red"
                }`}
              >
                {pair.label}
              </button>
            );
          })}
        </div>

        {/* Comparison slider */}
        <div className="mx-auto mt-8 max-w-3xl">
          <div
            ref={containerRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="relative aspect-[16/10] select-none overflow-hidden rounded-2xl border border-brand-border bg-black shadow-xl touch-none cursor-ew-resize"
          >
            {/* After image (base layer) */}
            <StudioImage
              src={activePair.afterSrc}
              alt={`${activePair.alt} — edited`}
              width={activePair.width}
              height={activePair.height}
              loading="lazy"
              draggable={false}
              className="pointer-events-none h-full w-full object-cover"
            />

            {/* Before image (clipped left layer; grayscale/dull when using placeholders) */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
            >
              <StudioImage
                src={activePair.beforeSrc}
                alt={`${activePair.alt} — unedited`}
                width={activePair.width}
                height={activePair.height}
                loading="lazy"
                draggable={false}
                className={`h-full w-full object-cover ${
                  USE_PLACEHOLDERS
                    ? "grayscale contrast-90 brightness-95 saturate-50"
                    : ""
                }`}
              />
            </div>

            {/* Labels */}
            <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-black/65 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
              Before
            </span>
            <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-brand-red px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
              After
            </span>

            {/* Vertical divider + keyboard-accessible handle */}
            <div
              role="slider"
              tabIndex={0}
              aria-label={`Before and after slider for ${activePair.label}`}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={position}
              onKeyDown={handleKeyDown}
              style={{ left: `${position}%` }}
              className="absolute inset-y-0 z-10 -translate-x-1/2 focus:outline-none"
            >
              <div className="mx-auto h-full w-0.5 bg-white shadow" />
              <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-brand-red text-white shadow-lg">
                <MoveHorizontal className="h-5 w-5" aria-hidden="true" />
              </div>
            </div>
          </div>

          <p className="mt-3 text-center text-sm text-brand-muted">
            {activePair.note} · Use mouse, touch or arrow keys
          </p>
        </div>
      </div>
    </section>
  );
}
