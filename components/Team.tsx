import React from "react";
import { Phone } from "lucide-react";
import { teamData } from "@/data/team";
import SectionHeading from "./SectionHeading";
import StudioImage from "./StudioImage";

export default function Team() {
  return (
    <section id="team" className="section-pad bg-brand-tinted">
      <div className="site-container">
        <SectionHeading
          eyebrow="Founders"
          title="The people behind the lens"
          subtitle="Two storytellers leading every frame, edit and client conversation."
        />

        <div className="mx-auto mt-12 grid max-w-3xl gap-8 sm:grid-cols-2">
          {teamData.map((member) => (
            <article
              key={member.id}
              className="studio-card group flex flex-col items-center p-7 text-center transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="relative h-36 w-36 overflow-hidden rounded-full border-4 border-brand-tinted shadow-md">
                <StudioImage
                  src={member.image}
                  alt={member.alt}
                  width={member.width}
                  height={member.height}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <span className="mt-5 rounded-full bg-brand-tinted px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-brand-red">
                {member.role}
              </span>
              <h3 className="mt-2 font-serif text-3xl font-semibold text-brand-ink">
                {member.name}
              </h3>
              <p className="mt-2 text-sm text-brand-muted">{member.bio}</p>

              <a
                href={`tel:${member.phoneTel}`}
                className="mt-5 inline-flex items-center gap-2 rounded-full border border-brand-border px-4 py-2 text-sm font-medium text-brand-ink transition hover:border-brand-red hover:text-brand-red"
              >
                <Phone className="h-4 w-4 text-brand-red" aria-hidden="true" />
                {member.phoneDisplay}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
