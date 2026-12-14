import React from "react";
import { siteConfig } from "@/data/site";
import SectionHeading from "./SectionHeading";

export default function Process() {
  const steps = siteConfig.processSteps;

  return (
    <section id="process" className="section-pad">
      <div className="site-container">
        <SectionHeading
          eyebrow="How it works"
          title="From first call to your album"
          subtitle="Five simple steps after you book."
        />

        <div className="relative mt-14">
          {/* Connecting line: vertical on mobile, horizontal on desktop */}
          <div
            aria-hidden="true"
            className="absolute left-6 top-6 bottom-6 w-0.5 bg-brand-border md:left-10 md:right-10 md:top-6 md:bottom-auto md:h-0.5 md:w-auto"
          />

          <ol className="relative grid gap-8 md:grid-cols-5 md:gap-5">
            {steps.map((item) => (
              <li
                key={item.step}
                className="relative flex items-start gap-5 md:flex-col md:items-center md:text-center"
              >
                <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-red font-serif text-lg font-bold text-white shadow-md ring-4 ring-brand-cream">
                  {item.step}
                </div>

                <div className="pt-1 md:pt-2">
                  <h3 className="font-serif text-xl font-semibold text-brand-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-brand-muted">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
