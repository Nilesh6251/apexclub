"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowDown, Camera, ChevronLeft, ChevronRight } from "lucide-react";
import { heroBackground } from "@/data/hero";
import { siteConfig } from "@/data/site";
import LensGraphic from "./LensGraphic";
import Modal from "./Modal";
import StudioImage from "./StudioImage";

const COLLAGE_LAYOUT: Array<{
  left: number;
  top: number;
  rotate: number;
  delay: string;
}> = [
  { left: 2, top: 8, rotate: -6, delay: "0s" },
  { left: 16, top: 52, rotate: 5, delay: "-2.5s" },
  { left: 30, top: -4, rotate: 4, delay: "-5s" },
  { left: 46, top: 60, rotate: -4, delay: "-7.5s" },
  { left: 62, top: 6, rotate: 6, delay: "-1.5s" },
  { left: 76, top: 48, rotate: -5, delay: "-4s" },
  { left: 88, top: -2, rotate: 3, delay: "-6.5s" },
  { left: 90, top: 66, rotate: -6, delay: "-9s" },
];

function CollageFrame({ src }: { src: string }) {
  const [errored, setErrored] = useState(false);

  if (!src || errored) {
    return (
      <div className="h-full w-full bg-gradient-to-br from-[#fdeceb] via-[#ecc1be] to-[#9b2c33]" />
    );
  }

  return (
    <Image
      src={src}
      alt=""
      width={800}
      height={1067}
      loading="lazy"
      onError={() => setErrored(true)}
      className="h-full w-full object-cover"
    />
  );
}

export default function Hero() {
  const [slideshowOpen, setSlideshowOpen] = useState(false);
  const [slideIndex, setSlideIndex] = useState(0);

  const slides = siteConfig.heroSlideshow;
  const activeSlide = slides[slideIndex];

  const prevSlide = () => {
    setSlideIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const nextSlide = () => {
    setSlideIndex((prev) => (prev + 1) % slides.length);
  };

  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden pb-10 pt-28 sm:pt-32"
    >
      {/* Background scattered photo collage + theme fog overlay (z-0) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        {COLLAGE_LAYOUT.map((pos, idx) => (
          <div
            key={idx}
            style={{
              left: `${pos.left}%`,
              top: `${pos.top}%`,
              width: "clamp(150px, 18vw, 260px)",
              transform: `rotate(${pos.rotate}deg)`,
            }}
            className="absolute aspect-[3/4] opacity-60"
          >
            <div
              style={{ animationDelay: pos.delay }}
              className="hero-collage-float h-full w-full overflow-hidden rounded-[8px] shadow-lg"
            >
              <CollageFrame src={heroBackground[idx] ?? ""} />
            </div>
          </div>
        ))}

        {/* Theme background fog gradient overlay: 93% left -> 72% center -> 88% right */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(var(--color-bg-rgb), 0.93) 0%, rgba(var(--color-bg-rgb), 0.72) 50%, rgba(var(--color-bg-rgb), 0.88) 100%)",
          }}
        />
      </div>

      {/* Subtle radial background accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-10 z-[1] h-[480px] w-[480px] rounded-full bg-brand-red/10 blur-3xl"
      />

      <div className="site-container relative z-[2] my-auto grid items-center gap-12 lg:grid-cols-12">
        {/* Left copy */}
        <div className="lg:col-span-7">
          <h1 className="font-serif text-4xl font-semibold leading-[1.08] text-brand-ink sm:text-5xl md:text-6xl">
            {siteConfig.name} — capturing your{" "}
            <em className="font-serif italic text-brand-red">forever</em> moments
          </h1>

          <p className="mt-5 max-w-xl text-base text-brand-muted sm:text-lg">
            Weddings, pre-wedding stories, maternity glow and baby&apos;s first
            smiles. Every frame is a memory your family keeps for generations.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href="#contact" className="btn-primary text-sm sm:text-base">
              Book your date
            </a>
            <button
              type="button"
              onClick={() => {
                setSlideIndex(0);
                setSlideshowOpen(true);
              }}
              className="btn-outline text-sm sm:text-base"
            >
              <Camera className="h-4 w-4 text-brand-red" aria-hidden="true" />
              Look through the lens
            </button>
          </div>
        </div>

        {/* Right camera lens */}
        <div className="lg:col-span-5">
          <LensGraphic
            onClick={() => {
              setSlideIndex(0);
              setSlideshowOpen(true);
            }}
          />
        </div>
      </div>

      {/* Bottom scroll cue */}
      <div className="site-container relative z-[2] mt-10 flex justify-center">
        <a
          href="#about"
          className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-brand-muted transition hover:text-brand-red"
        >
          <span>Scroll to look through the lens</span>
          <ArrowDown className="h-4 w-4 animate-bounce text-brand-red" aria-hidden="true" />
        </a>
      </div>

      {/* Hero slideshow modal */}
      <Modal
        isOpen={slideshowOpen}
        onClose={() => setSlideshowOpen(false)}
        ariaLabel="Studio lens slideshow"
        maxWidthClass="max-w-3xl"
      >
        <div className="p-4 sm:p-6">
          <div className="mb-3 pr-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-red">
              Through the apexphotoclub Lens
            </p>
            <h3 className="font-serif text-2xl font-semibold text-brand-ink">
              {activeSlide.caption}
            </h3>
          </div>

          <div className="relative overflow-hidden rounded-xl border border-brand-border bg-black">
            <StudioImage
              src={activeSlide.src}
              alt={activeSlide.alt}
              width={activeSlide.width}
              height={activeSlide.height}
              priority
              className="h-auto max-h-[62vh] w-full object-cover"
            />
          </div>

          <div className="mt-4 flex items-center justify-between">
            <span className="text-sm text-brand-muted">
              {slideIndex + 1} / {slides.length}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous slideshow photo"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-brand-border bg-brand-surface text-brand-ink transition hover:border-brand-red hover:text-brand-red"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next slideshow photo"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-brand-border bg-brand-surface text-brand-ink transition hover:border-brand-red hover:text-brand-red"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </Modal>
    </section>
  );
}
