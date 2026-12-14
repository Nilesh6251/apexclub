"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { servicesData, type ShootType } from "@/data/services";
import SectionHeading from "./SectionHeading";
import StudioImage from "./StudioImage";

export function selectShootAndScroll(shootType: ShootType) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent("apex:select-shoot", { detail: shootType })
  );
  const contactEl = document.getElementById("contact");
  if (contactEl) {
    contactEl.scrollIntoView({ behavior: "smooth" });
  }
}

export default function Services() {
  return (
    <section id="services" className="section-pad bg-brand-tinted">
      <div className="site-container">
        <SectionHeading
          eyebrow="What we shoot"
          title="Our photography services"
          subtitle="Everything you need to remember your special moments, beautifully captured."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {servicesData.map((service) => (
            <article
              key={service.id}
              className="studio-card group flex flex-col overflow-hidden transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-brand-cream">
                <StudioImage
                  src={service.image}
                  alt={service.alt}
                  width={service.width}
                  height={service.height}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-serif text-2xl font-semibold text-brand-ink">
                  {service.title}
                </h3>
                <p className="mt-2 flex-1 text-sm text-brand-muted">
                  {service.description}
                </p>

                <button
                  type="button"
                  onClick={() => selectShootAndScroll(service.shootType)}
                  className="mt-5 inline-flex items-center gap-2 self-start rounded-full border border-brand-border px-4 py-2 text-xs font-semibold text-brand-red transition hover:border-brand-red hover:bg-brand-red hover:text-white"
                >
                  <span>Book this shoot</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
