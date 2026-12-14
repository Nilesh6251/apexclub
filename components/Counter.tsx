"use client";

import React, { useEffect, useRef, useState } from "react";

interface CounterProps {
  target: number;
  suffix?: string;
  label: string;
  durationMs?: number;
}

export default function Counter({
  target,
  suffix = "+",
  label,
  durationMs = 1400,
}: CounterProps) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      setValue(target);
      hasAnimated.current = true;
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry?.isIntersecting || hasAnimated.current) return;
        hasAnimated.current = true;

        const start = performance.now();
        const step = (now: number) => {
          const progress = Math.min((now - start) / durationMs, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setValue(Math.round(eased * target));
          if (progress < 1) {
            requestAnimationFrame(step);
          }
        };
        requestAnimationFrame(step);
        observer.disconnect();
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, durationMs]);

  return (
    <div
      ref={ref}
      className="rounded-2xl border border-brand-border bg-brand-surface p-4 text-center sm:p-5"
    >
      <p className="font-serif text-3xl font-semibold text-brand-red sm:text-4xl">
        {value}
        {suffix}
      </p>
      <p className="mt-1 text-xs font-medium text-brand-muted sm:text-sm">
        {label}
      </p>
    </div>
  );
}
