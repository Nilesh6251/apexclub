"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { StoryItem } from "@/data/stories";

export interface CardOriginRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

interface StoryModalProps {
  story: StoryItem | null;
  originRect: CardOriginRect | null;
  onClose: () => void;
}

const TOTAL_SHEETS = 6;
const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

interface BookPhotoProps {
  src?: string;
  alt: string;
  photoNumber: number;
}

function BookPhoto({ src, alt, photoNumber }: BookPhotoProps) {
  const [errored, setErrored] = useState(false);

  useEffect(() => {
    setErrored(false);
  }, [src]);

  if (!src || errored) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#fdeceb] via-[#e7b2af] to-[#8e242a] p-4 text-center text-white"
      >
        <span className="font-serif text-xl italic sm:text-2xl">
          apexphotoclub
        </span>
        <span className="mt-1 text-[11px] uppercase tracking-[0.2em] text-white/85">
          Photo {photoNumber}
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

export default function StoryModal({
  story,
  originRect,
  onClose,
}: StoryModalProps) {
  const [flippedCount, setFlippedCount] = useState(0);
  const [turningSheet, setTurningSheet] = useState<number | null>(null);
  const [liftTransform, setLiftTransform] = useState<string>("none");
  const [liftTransition, setLiftTransition] = useState<string>("none");
  const [backdropVisible, setBackdropVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const dialogRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const isOpen = Boolean(story);

  const turnTo = useCallback(
    (nextCount: number) => {
      if (nextCount < 0 || nextCount > TOTAL_SHEETS || nextCount === flippedCount)
        return;

      const movingIdx =
        nextCount > flippedCount ? flippedCount : flippedCount - 1;
      setTurningSheet(movingIdx);
      setFlippedCount(nextCount);

      if (reducedMotion) {
        setTurningSheet(null);
      } else {
        window.setTimeout(() => {
          setTurningSheet((curr) => (curr === movingIdx ? null : curr));
        }, 680);
      }
    },
    [flippedCount, reducedMotion]
  );

  const handleNext = useCallback(() => {
    turnTo(Math.min(TOTAL_SHEETS, flippedCount + 1));
  }, [flippedCount, turnTo]);

  const handlePrev = useCallback(() => {
    turnTo(Math.max(0, flippedCount - 1));
  }, [flippedCount, turnTo]);

  // Body scroll lock, focus trap, keyboard navigation, and FLIP lift-up animation
  useEffect(() => {
    if (!story) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const isReduced = mq.matches;
    setReducedMotion(isReduced);

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    setFlippedCount(0);
    setTurningSheet(null);

    let raf1 = 0;
    let raf2 = 0;
    let openCoverTimer = 0;

    if (isReduced) {
      setBackdropVisible(true);
      setLiftTransform("none");
      setLiftTransition("none");
      setFlippedCount(1);
    } else {
      setBackdropVisible(false);
      const stage = stageRef.current;

      if (originRect && stage) {
        const target = stage.getBoundingClientRect();
        // Closed cover sits on the right half of the book stage shifted -25%
        const dx =
          originRect.left +
          originRect.width / 2 -
          (target.left + target.width / 2);
        const dy =
          originRect.top +
          originRect.height / 2 -
          (target.top + target.height / 2);
        const sx = Math.max(0.25, originRect.width / (target.width * 0.5));
        const sy = Math.max(0.25, originRect.height / target.height);

        setLiftTransition("none");
        setLiftTransform(`translate3d(${dx}px, ${dy}px, 0) scale(${sx}, ${sy})`);

        raf1 = requestAnimationFrame(() => {
          raf2 = requestAnimationFrame(() => {
            setBackdropVisible(true);
            setLiftTransition(
              "transform 650ms cubic-bezier(0.22, 1.12, 0.36, 1)"
            );
            setLiftTransform("translate3d(0, 0, 0) scale(1, 1)");
          });
        });

        openCoverTimer = window.setTimeout(() => {
          setTurningSheet(0);
          setFlippedCount(1);
          window.setTimeout(() => setTurningSheet(null), 680);
        }, 700);
      } else {
        setBackdropVisible(true);
        setLiftTransform("none");
        openCoverTimer = window.setTimeout(() => {
          setFlippedCount(1);
        }, 120);
      }
    }

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 30);

    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
      window.clearTimeout(openCoverTimer);
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus();
    };
  }, [story, originRect]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        handleNext();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        handlePrev();
      } else if (e.key === "Tab" && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose, handleNext, handlePrev]);

  if (!story) return null;

  // Counter text
  const counterLabel =
    flippedCount === 0
      ? "Cover"
      : flippedCount === TOTAL_SHEETS
      ? "The end"
      : `Photos ${flippedCount * 2 - 1}–${flippedCount * 2} of 10`;

  // Book horizontal centering shift
  const bookCenterShift =
    flippedCount === 0
      ? "translateX(-25%)"
      : flippedCount === TOTAL_SHEETS
      ? "translateX(25%)"
      : "translateX(0%)";

  const sheetSpecs = [
    { type: "cover" as const, backPhotoIdx: 0 }, // Sheet 0: Front=Cover, Back=Photo 1
    { frontPhotoIdx: 1, backPhotoIdx: 2 }, // Sheet 1: Photo 2 / Photo 3
    { frontPhotoIdx: 3, backPhotoIdx: 4 }, // Sheet 2: Photo 4 / Photo 5
    { frontPhotoIdx: 5, backPhotoIdx: 6 }, // Sheet 3: Photo 6 / Photo 7
    { frontPhotoIdx: 7, backPhotoIdx: 8 }, // Sheet 4: Photo 8 / Photo 9
    { frontPhotoIdx: 9, typeEnd: true as const }, // Sheet 5: Photo 10 / Thank you
  ];

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${story.name} photo album`}
      className="fixed inset-0 z-50 flex flex-col items-center justify-between p-3 sm:p-6"
    >
      {/* Fading dark backdrop */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className={`fixed inset-0 bg-black/90 transition-opacity duration-500 ${
          backdropVisible ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Top header bar */}
      <div className="relative z-20 flex w-full max-w-5xl items-center justify-between text-white">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-red">
            {story.tag} · {story.place}
          </p>
          <h3 className="font-serif text-xl font-semibold sm:text-2xl">
            {story.name}
          </h3>
        </div>

        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Close album modal"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/60 text-white transition hover:border-brand-red hover:bg-brand-red"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* Centered 3D Book stage */}
      <div
        className="relative z-10 my-auto flex w-full max-w-4xl items-center justify-center py-3"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <div
          ref={stageRef}
          style={{
            transform: liftTransform,
            transition: liftTransition,
          }}
          className="perspective-2400 relative aspect-[8/5] w-full max-w-[760px]"
        >
          {/* Shift wrapper to keep cover / end centered */}
          <div
            style={{
              transform: bookCenterShift,
              transition: reducedMotion
                ? "none"
                : "transform 550ms cubic-bezier(0.4, 0, 0.2, 1)",
            }}
            className="preserve-3d relative h-full w-full"
          >
            {/* Left tap zone (Prev) & Right tap zone (Next) */}
            <button
              type="button"
              onClick={handlePrev}
              disabled={flippedCount === 0}
              aria-label="Previous album page"
              className="absolute inset-y-0 left-0 z-40 w-1/2 cursor-pointer bg-transparent focus:outline-none disabled:cursor-default"
            />
            <button
              type="button"
              onClick={handleNext}
              disabled={flippedCount === TOTAL_SHEETS}
              aria-label="Next album page"
              className="absolute inset-y-0 right-0 z-40 w-1/2 cursor-pointer bg-transparent focus:outline-none disabled:cursor-default"
            />

            {/* 6 double-sided 3D sheets */}
            {sheetSpecs.map((spec, sheetIdx) => {
              const isFlipped = sheetIdx < flippedCount;
              const zIndex =
                turningSheet === sheetIdx
                  ? 30
                  : isFlipped
                  ? sheetIdx + 1
                  : TOTAL_SHEETS - sheetIdx;

              return (
                <div
                  key={sheetIdx}
                  style={{
                    zIndex,
                    transformOrigin: "left center",
                    transform: isFlipped ? "rotateY(-180deg)" : "rotateY(0deg)",
                    transition: reducedMotion
                      ? "none"
                      : "transform 680ms cubic-bezier(0.645, 0.045, 0.355, 1)",
                  }}
                  className="preserve-3d absolute bottom-0 left-1/2 top-0 w-1/2"
                >
                  {/* FRONT FACE */}
                  <div className="backface-hidden absolute inset-0 overflow-hidden rounded-r-2xl border border-white/15 bg-[#1c1313] shadow-2xl">
                    {spec.type === "cover" ? (
                      <div className="relative h-full w-full">
                        <BookPhoto
                          src={story.cover}
                          alt={`${story.name} cover`}
                          photoNumber={0}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                        <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-7">
                          <span className="inline-block rounded-full bg-brand-red px-3 py-1 text-[10px] font-semibold uppercase tracking-wider">
                            {story.tag}
                          </span>
                          <h4 className="mt-2 font-serif text-2xl font-semibold sm:text-3xl">
                            {story.name}
                          </h4>
                          <p className="mt-1 text-xs text-white/80">
                            {story.place}
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div className="relative h-full w-full">
                        <BookPhoto
                          src={story.photos[spec.frontPhotoIdx]}
                          alt={`${story.name} photo ${spec.frontPhotoIdx + 1}`}
                          photoNumber={spec.frontPhotoIdx + 1}
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-y-0 left-0 w-6 bg-gradient-to-r from-black/35 to-transparent"
                        />
                      </div>
                    )}
                  </div>

                  {/* BACK FACE */}
                  <div
                    style={{ transform: "rotateY(180deg)" }}
                    className="backface-hidden absolute inset-0 overflow-hidden rounded-l-2xl border border-white/15 bg-[#1c1313] shadow-2xl"
                  >
                    {spec.typeEnd ? (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#fdeceb] via-[#e49e9d] to-[#7c1b22] p-6 text-center text-white">
                        <span className="rounded-full border border-white/50 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em]">
                          The end
                        </span>
                        <h4 className="mt-4 font-serif text-3xl italic sm:text-4xl">
                          Thank you
                        </h4>
                        <p className="mt-2 max-w-[220px] text-xs text-white/85">
                          {story.name} · {story.place}
                        </p>
                      </div>
                    ) : (
                      <div className="relative h-full w-full">
                        <BookPhoto
                          src={story.photos[spec.backPhotoIdx]}
                          alt={`${story.name} photo ${spec.backPhotoIdx + 1}`}
                          photoNumber={spec.backPhotoIdx + 1}
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-y-0 right-0 w-6 bg-gradient-to-l from-black/35 to-transparent"
                        />
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom navigation bar */}
      <div className="relative z-20 flex w-full max-w-md items-center justify-between gap-4 text-white">
        <button
          type="button"
          onClick={handlePrev}
          disabled={flippedCount === 0}
          aria-label="Previous sheet"
          className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/50 px-4 py-2 text-xs font-medium transition hover:border-brand-red hover:bg-brand-red disabled:cursor-not-allowed disabled:opacity-40 sm:text-sm"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          Prev
        </button>

        <span className="rounded-full bg-white/10 px-4 py-1.5 text-xs font-medium tracking-wider sm:text-sm">
          {counterLabel}
        </span>

        <button
          type="button"
          onClick={handleNext}
          disabled={flippedCount === TOTAL_SHEETS}
          aria-label="Next sheet"
          className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/50 px-4 py-2 text-xs font-medium transition hover:border-brand-red hover:bg-brand-red disabled:cursor-not-allowed disabled:opacity-40 sm:text-sm"
        >
          Next
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
