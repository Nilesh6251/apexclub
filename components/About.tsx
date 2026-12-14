
import clsx from 'clsx';
import Image from 'next/image';
import React from "react";
import { siteConfig } from "@/data/site";
import Counter from "./Counter";
import StudioImage from "./StudioImage";

export default function About() {
  const { aboutImage, stats } = siteConfig;

  return (
    <section id="about" className="section-pad">
      <div className={clsx('site-container', 'grid', 'items-center', 'gap-12', 'lg:grid-cols-12')}>
        {/* Left studio photo frame (4:5) */}
        <div className={clsx('relative', 'mx-auto', 'w-full', 'max-w-md', 'lg:col-span-5', 'lg:max-w-none')}>
          <div className={clsx('group', 'relative', 'aspect-[4/5]', 'overflow-hidden', 'rounded-2xl', 'border', 'border-brand-border', 'bg-brand-tinted', 'shadow-lg')}>
            <StudioImage
              src={aboutImage.src}
              alt={aboutImage.alt}
              width={aboutImage.width}
              height={aboutImage.height}
              loading="lazy"
              className={clsx('h-full', 'w-full', 'object-cover', 'transition-transform', 'duration-700', 'group-hover:scale-105')}
            />
          </div>
          <div className={clsx('mt-4', 'inline-flex', 'items-center', 'gap-2', 'rounded-full', 'bg-brand-red', 'px-5', 'py-2.5', 'text-xs', 'font-semibold', 'text-white', 'shadow-lg', 'sm:absolute', 'sm:-bottom-5', 'sm:right-6', 'sm:mt-0', 'sm:text-sm')}>
            {aboutImage.badgeText}
          </div>
        </div>

        {/* Right story + counters */}
        <div className="lg:col-span-7">
          <p className={clsx('mb-2', 'text-xs', 'font-semibold', 'uppercase', 'tracking-[0.22em]', 'text-brand-red')}>
            About the studio
          </p>
          <h2 className={clsx('font-serif', 'text-3xl', 'font-semibold', 'leading-tight', 'text-brand-ink', 'sm:text-4xl', 'md:text-[2.65rem]')}>
            Every picture tells a story
          </h2>

          <div className={clsx('mt-5', 'space-y-4', 'text-base', 'text-brand-muted', 'sm:text-lg')}>
            <p>
              apexphotoclub is a professional photography studio made for the
              moments that matter most. We shoot candid and emotional, then edit
              with care so your photos feel as real as the day itself.
            </p>
            <p>
              From the haldi colours and the pheras to the quiet wait before a
              new life arrives, we&apos;re with you through every chapter.
            </p>
          </div>

          <div className={clsx('mt-8', 'grid', 'grid-cols-3', 'gap-3', 'sm:gap-5')}>
            {stats.map((stat) => (
              <Counter
                key={stat.label}
                target={stat.value}
                suffix={stat.suffix}
                label={stat.label}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
