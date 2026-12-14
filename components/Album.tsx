"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { albumCouples } from "@/data/album";
import SectionHeading from "./SectionHeading";

const SPREADS_PER_COUPLE = 5; // 10 photos = 5 spreads (2 photos per spread)
const TOTAL_STEPS = 1 + albumCouples.length * SPREADS_PER_COUPLE + 1; // Cover + 20 spreads + The end = 22

const chips = [
  { label: "Cover", targetStep: 0 },
  { label: "Page 1", targetStep: 1 },
  { label: "Page 2", targetStep: 6 },
  { label: "Page 3", targetStep: 11 },
  { label: "Page 4", targetStep: 16 },
  { label: "The end", targetStep: TOTAL_STEPS - 1 },
];

interface AlbumPhotoProps {
  src?: string;
  alt: string;
  labelNumber: number;
}

function AlbumPhoto({ src, alt, labelNumber }: AlbumPhotoProps) {
  const [errored, setErrored] = useState(false);

  useEffect(() => {
    setErrored(false);
  }, [src]);

  if (!src || errored) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#fdeceb] via-[#ecc1be] to-[#9b2c33] p-4 text-center text-white"
      >
        <span className="font-serif text-2xl italic">apexphotoclub</span>
        <span className="mt-1 text-xs uppercase tracking-[0.2em] text-white/85">
          Photo {labelNumber}
        </span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={800}
      height={1000}
      loading="lazy"
      onError={() => setErrored(true)}
      className="h-full w-full object-cover"
    />
  );
}

export default function Album() {
  const [step, setStep] = useState(0);
  const [flipPhase, setFlipPhase] = useState<"idle" | "out-next" | "out-prev">(
    "idle"
  );
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const goToStep = (nextStep: number, direction?: "next" | "prev") => {
    if (nextStep < 0 || nextStep >= TOTAL_STEPS || nextStep === step) return;
    const dir = direction ?? (nextStep > step ? "next" : "prev");

    if (reducedMotion) {
      setStep(nextStep);
      return;
    }

    setFlipPhase(dir === "next" ? "out-next" : "out-prev");
    window.setTimeout(() => {
      setStep(nextStep);
      setFlipPhase("idle");
    }, 240);
  };

  const handlePrev = () => goToStep(step - 1, "prev");
  const handleNext = () => goToStep(step + 1, "next");

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      handleNext();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      handlePrev();
    }
  };

  const isCover = step === 0;
  const isEnd = step === TOTAL_STEPS - 1;
  const coupleIndex = !isCover && !isEnd ? Math.floor((step - 1) / SPREADS_PER_COUPLE) : -1;
  const spreadIndex = !isCover && !isEnd ? (step - 1) % SPREADS_PER_COUPLE : 0;
  const activeCouple = coupleIndex >= 0 ? albumCouples[coupleIndex] : null;

  const activeChipLabel = isCover
    ? "Cover"
    : isEnd
    ? "The end"
    : `Page ${coupleIndex + 1}`;

  const leftPhotoNum = spreadIndex * 2 + 1;
  const rightPhotoNum = spreadIndex * 2 + 2;

  const cardTransform = reducedMotion
    ? "none"
    : flipPhase === "out-next"
    ? "rotateY(-24deg)"
    : flipPhase === "out-prev"
    ? "rotateY(24deg)"
    : "rotateY(0deg)";

  return (
    <section id="album" className="section-pad">
      <div className="site-container">
        <SectionHeading
          eyebrow="Heirloom Print"
          title="Flip through our album"
          subtitle="Tap the page or use the arrows to turn it. Pick Page 1 to 4 to open a couple's album."
        />

        <div
          className="mx-auto mt-12 max-w-4xl focus:outline-none"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          aria-label="Interactive wedding flip album. Use left and right arrow keys to turn pages."
        >
          {/* Main spread card */}
          <div className="perspective-1500">
            <div
              style={{
                transform: cardTransform,
                transformOrigin: "left center",
                opacity: flipPhase === "idle" ? 1 : 0.72,
              }}
              className="preserve-3d relative overflow-hidden rounded-[18px] border border-brand-border bg-brand-surface shadow-2xl transition-all duration-300 ease-out"
            >
              {/* COVER SPREAD */}
              {isCover && (
                <div
                  onClick={handleNext}
                  role="button"
                  tabIndex={-1}
                  aria-label="Album cover spread. Tap to turn to Page 1."
                  className="grid cursor-pointer grid-cols-1 md:grid-cols-2"
                >
                  {/* Left rose-pink gradient cover */}
                  <div className="relative flex min-h-[290px] items-center justify-center bg-gradient-to-br from-[#fdeceb] via-[#f2b8b5] to-[#b51a20] p-8 sm:min-h-[380px]">
                    <div className="flex h-48 w-48 flex-col items-center justify-center rounded-full border-2 border-white/60 bg-white/15 p-5 text-center text-white backdrop-blur-sm shadow-xl">
                      <span className="font-serif text-xl italic">
                        Cover spread
                      </span>
                      <span className="my-2 h-px w-14 bg-white/60" />
                      <span className="text-[11px] font-semibold uppercase tracking-[0.22em]">
                        SIGNATURE ALBUM
                      </span>
                    </div>
                  </div>

                  {/* Right info card */}
                  <div className="flex flex-col justify-between p-7 sm:p-10">
                    <div>
                      <span className="inline-block rounded-full bg-brand-tinted px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-brand-red">
                        COVER
                      </span>
                      <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-brand-muted">
                        APEXPHOTOCLUB · SIGNATURE WEDDING ALBUM
                      </p>
                      <h3 className="mt-2 font-serif text-3xl font-semibold text-brand-ink sm:text-4xl">
                        Forever begins here
                      </h3>
                      <p className="mt-3 text-sm text-brand-muted sm:text-base">
                        Handcrafted fine-art layflat wedding album
                      </p>
                    </div>

                    <div className="mt-8 flex items-center justify-between border-t border-brand-border pt-4 text-xs text-brand-muted">
                      <span>Page 1 of 6</span>
                      <span className="font-semibold text-brand-red">
                        Tap to turn →
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* COUPLE SPREAD (Pages 1 to 4, 2 photos side-by-side even on mobile) */}
              {activeCouple && (
                <div>
                  <div className="relative grid grid-cols-2">
                    {/* Left page (tap -> Prev) */}
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label={`Previous page (${activeCouple.name} photo ${leftPhotoNum})`}
                      className="group relative aspect-[4/5] overflow-hidden bg-brand-tinted text-left focus-visible:outline-none"
                    >
                      <AlbumPhoto
                        src={activeCouple.photos[leftPhotoNum - 1]}
                        alt={`${activeCouple.name} photo ${leftPhotoNum}`}
                        labelNumber={leftPhotoNum}
                      />
                      <span className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-black/55 px-2.5 py-0.5 text-[11px] font-medium text-white">
                        {leftPhotoNum}
                      </span>
                      <span className="pointer-events-none absolute inset-0 bg-black/0 transition group-hover:bg-black/10" />
                    </button>

                    {/* Center book spine shadow */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-1/2 z-10 w-6 -translate-x-1/2 bg-gradient-to-r from-black/20 via-black/5 to-black/20"
                    />

                    {/* Right page (tap -> Next) */}
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label={`Next page (${activeCouple.name} photo ${rightPhotoNum})`}
                      className="group relative aspect-[4/5] overflow-hidden bg-brand-tinted text-left focus-visible:outline-none"
                    >
                      <AlbumPhoto
                        src={activeCouple.photos[rightPhotoNum - 1]}
                        alt={`${activeCouple.name} photo ${rightPhotoNum}`}
                        labelNumber={rightPhotoNum}
                      />
                      <span className="pointer-events-none absolute bottom-3 right-3 rounded-full bg-black/55 px-2.5 py-0.5 text-[11px] font-medium text-white">
                        {rightPhotoNum}
                      </span>
                      <span className="pointer-events-none absolute inset-0 bg-black/0 transition group-hover:bg-black/10" />
                    </button>
                  </div>

                  {/* Couple spread footer caption */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-brand-border bg-brand-surface px-5 py-3.5 text-xs sm:px-7 sm:text-sm">
                    <p className="font-medium text-brand-ink">
                      {activeCouple.name} ·{" "}
                      <span className="text-brand-muted">
                        {activeCouple.place}
                      </span>{" "}
                      ·{" "}
                      <span className="font-semibold text-brand-red">
                        photos {leftPhotoNum}–{rightPhotoNum} of 10
                      </span>
                    </p>
                    <span className="text-xs text-brand-muted">
                      Tap left/right page to flip
                    </span>
                  </div>
                </div>
              )}

              {/* THE END SPREAD */}
              {isEnd && (
                <div className="grid grid-cols-1 md:grid-cols-2">
                  {/* Left Thank you seal */}
                  <div
                    onClick={handlePrev}
                    role="button"
                    tabIndex={-1}
                    aria-label="Go back to previous album spread"
                    className="flex min-h-[280px] cursor-pointer items-center justify-center bg-gradient-to-br from-[#fdeceb] via-[#e9a9a8] to-[#8e242a] p-8 sm:min-h-[380px]"
                  >
                    <div className="flex h-48 w-48 flex-col items-center justify-center rounded-full border-2 border-white/60 bg-white/15 p-5 text-center text-white backdrop-blur-sm shadow-xl">
                      <span className="font-serif text-3xl italic">
                        Thank you
                      </span>
                      <span className="my-2 h-px w-14 bg-white/60" />
                      <span className="text-[11px] font-semibold uppercase tracking-[0.2em]">
                        THE END
                      </span>
                    </div>
                  </div>

                  {/* Right CTA card */}
                  <div className="flex flex-col justify-between p-7 sm:p-10">
                    <div>
                      <span className="inline-block rounded-full bg-brand-tinted px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-brand-red">
                        THE END
                      </span>
                      <h3 className="mt-4 font-serif text-3xl font-semibold text-brand-ink sm:text-4xl">
                        Your story is next
                      </h3>
                      <p className="mt-3 text-sm text-brand-muted sm:text-base">
                        Every frame we shoot is crafted to be held in your hands
                        for decades to come.
                      </p>
                      <a
                        href="#contact"
                        className="btn-primary mt-6 text-sm"
                      >
                        Book your shoot
                      </a>
                    </div>

                    <div className="mt-8 flex items-center justify-between border-t border-brand-border pt-4 text-xs text-brand-muted">
                      <span>Page 6 of 6</span>
                      <button
                        type="button"
                        onClick={() => goToStep(0, "prev")}
                        className="font-semibold text-brand-red hover:underline"
                      >
                        ↺ Back to Cover
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Controls: Prev button, chips, Next button */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={handlePrev}
              disabled={step === 0}
              aria-label="Previous album spread"
              className="btn-outline px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              Prev
            </button>

            <div className="flex flex-wrap items-center justify-center gap-1.5">
              {chips.map((chip) => {
                const isActive = activeChipLabel === chip.label;
                return (
                  <button
                    key={chip.label}
                    type="button"
                    onClick={() => goToStep(chip.targetStep)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                      isActive
                        ? "bg-brand-red text-white shadow-sm"
                        : "border border-brand-border bg-brand-surface text-brand-muted hover:border-brand-red hover:text-brand-red"
                    }`}
                  >
                    {chip.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleNext}
              disabled={step === TOTAL_STEPS - 1}
              aria-label="Next album spread"
              className="btn-outline px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
