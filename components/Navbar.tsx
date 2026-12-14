"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, Moon, Sun, X } from "lucide-react";
import { siteConfig } from "@/data/site";

const navLinks = [
  { label: "About", href: "#about", id: "about" },
  { label: "Services", href: "#services", id: "services" },
  { label: "Gallery", href: "#gallery", id: "gallery" },
  { label: "Films", href: "#films", id: "films" },
  { label: "Stories", href: "#stories", id: "stories" },
  { label: "Album", href: "#album", id: "album" },
  { label: "Reviews", href: "#reviews", id: "reviews" },
  { label: "Contact", href: "#contact", id: "contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem("apex-theme");
    if (saved === "dark" || saved === "light") {
      setTheme(saved);
      document.documentElement.dataset.theme = saved;
    } else {
      const prefersDark = window.matchMedia(
        "(prefers-color-scheme: dark)"
      ).matches;
      setTheme(prefersDark ? "dark" : "light");
    }
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("apex-theme", next);
    } catch {
      // ignore storage errors
    }
  };

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-30% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "border-b border-brand-border shadow-sm"
          : "border-b border-transparent"
      }`}
      style={{
        backgroundColor: "var(--color-nav-bg)",
        backdropFilter: "blur(14px)",
      }}
    >
      <nav
        aria-label="Primary navigation"
        className="site-container flex h-[74px] items-center justify-between gap-4"
      >
        {/* Studio Logo */}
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
            priority
            className="logo-adaptive h-9 w-auto object-contain sm:h-10"
          />
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-5 lg:flex">
          {navLinks.map((link) => {
            const isActive = activeId === link.id;
            return (
              <li key={link.id}>
                <a
                  href={link.href}
                  className={`relative py-1 text-sm font-medium transition-colors ${
                    isActive
                      ? "text-brand-red"
                      : "text-brand-ink/85 hover:text-brand-red"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-brand-red"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right Theme Toggle + CTA + Mobile toggle */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Switch between light and dark mode"
            title={
              mounted && theme === "dark" ? "Light mode" : "Dark mode"
            }
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-brand-border bg-brand-surface text-brand-ink transition hover:border-brand-red hover:text-brand-red"
          >
            {mounted && theme === "dark" ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <a
            href="#contact"
            className="btn-primary hidden px-5 py-2.5 text-sm sm:inline-flex"
          >
            Book a Shoot
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={
              menuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-brand-border bg-brand-surface text-brand-ink transition hover:border-brand-red hover:text-brand-red lg:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile navigation menu */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-brand-border bg-brand-surface px-5 pb-6 pt-4 shadow-lg lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const isActive = activeId === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={link.href}
                    onClick={handleLinkClick}
                    className={`block rounded-xl px-4 py-2.5 text-base font-medium transition ${
                      isActive
                        ? "bg-brand-tinted text-brand-red"
                        : "text-brand-ink hover:bg-brand-tinted/60 hover:text-brand-red"
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
          <a
            href="#contact"
            onClick={handleLinkClick}
            className="btn-primary mt-4 w-full text-center text-sm"
          >
            Book a Shoot
          </a>
        </div>
      )}
    </header>
  );
}
