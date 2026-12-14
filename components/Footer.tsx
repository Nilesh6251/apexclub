import React from "react";
import Image from "next/image";
import { footerServices } from "@/data/services";
import { siteConfig } from "@/data/site";

const quickLinks = [
  { label: "About us", href: "#about" },
  { label: "Our team", href: "#team" },
  { label: "Love stories", href: "#stories" },
  { label: "Gallery", href: "#gallery" },
  { label: "Album", href: "#album" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer
      className="text-white/90"
      style={{ backgroundColor: "var(--color-footer)" }}
    >
      <div className="site-container py-14">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Column 1: Brand & Contact */}
          <div className="md:col-span-4">
            <a
              href="#top"
              className="inline-flex items-center"
              aria-label={`${siteConfig.name} home`}
            >
              <Image
                src="/logo.png"
                alt={siteConfig.name}
                width={1024}
                height={458}
                loading="lazy"
                className="h-11 w-auto object-contain brightness-0 invert"
              />
            </a>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/80">
              Professional wedding, pre-wedding, maternity and baby photography.
              Turning your moments into memories.
            </p>

            <div className="mt-5 space-y-1.5 text-sm text-white/85">
              <p>{siteConfig.fullAddress}</p>
              {siteConfig.phones.map((p) => (
                <p key={p.tel}>
                  <a
                    href={`tel:${p.tel}`}
                    className="text-white/85 transition hover:text-brand-red hover:underline"
                  >
                    {p.display}
                  </a>
                </p>
              ))}
              <p>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-white/85 transition hover:text-brand-red hover:underline"
                >
                  {siteConfig.email}
                </a>
              </p>
            </div>
          </div>

          {/* Column 2: Services (single column mobile, 2 columns desktop) */}
          <div className="md:col-span-5">
            <h3 className="font-serif text-xl font-semibold text-white">
              Services
            </h3>
            <ul className="mt-4 space-y-2 text-sm md:columns-2 md:gap-x-8">
              {footerServices.map((serviceName) => (
                <li key={serviceName} className="break-inside-avoid">
                  <a
                    href="#services"
                    className="inline-block text-white/85 transition hover:text-brand-red hover:underline"
                  >
                    {serviceName}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Quick links */}
          <div className="md:col-span-3">
            <h3 className="font-serif text-xl font-semibold text-white">
              Quick links
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-white/85 transition hover:text-brand-red hover:underline"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-6 text-center text-xs text-white/65 sm:flex-row sm:text-left">
          <p>© {siteConfig.name}. All rights reserved.</p>
          <p>
            Designed &amp; Managed by{" "}
            <a
              href="https://devlinkhub.in"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-white/90 transition hover:text-brand-red hover:underline"
            >
              DevLinkHub Team
            </a>
          </p>
          <p>{siteConfig.hours}</p>
        </div>
      </div>
    </footer>
  );
}
