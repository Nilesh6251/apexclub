"use client";

import React, { useEffect, useState } from "react";
import { Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import type { ShootType } from "@/data/services";
import { siteConfig } from "@/data/site";
import SectionHeading from "./SectionHeading";

const ACCESS_KEY = "6ca129a0-7fdf-4110-be46-b8bfdd982132";

type FormStatus = "idle" | "sending" | "sent" | "error";

const shootOptions: ShootType[] = [
  "Wedding",
  "Pre-Wedding",
  "Maternity",
  "Baby & Newborn",
  "Other",
];

export default function Contact() {
  const [name, setName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [shootType, setShootType] = useState<ShootType>("Wedding");
  const [eventDate, setEventDate] = useState<string>("");
  const [message, setMessage] = useState<string>("");
  const [botcheck, setBotcheck] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const [status, setStatus] = useState<FormStatus>("idle");

  useEffect(() => {
    const handleShootSelect = (event: Event) => {
      const customEvent = event as CustomEvent<ShootType>;
      if (customEvent.detail && shootOptions.includes(customEvent.detail)) {
        setShootType(customEvent.detail);
      }
    };

    window.addEventListener("apex:select-shoot", handleShootSelect);
    return () =>
      window.removeEventListener("apex:select-shoot", handleShootSelect);
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (botcheck) return;

    const cleanName = name.trim();
    const cleanPhone = phone.trim();
    const digits = cleanPhone.replace(/\D/g, "");
    const isValidPhone =
      digits.length === 10 || (digits.length === 12 && digits.startsWith("91"));

    if (!cleanName) {
      setError("Please enter your name.");
      setStatus("idle");
      return;
    }

    if (!cleanPhone || !isValidPhone) {
      setError("Please enter a valid 10-digit phone number.");
      setStatus("idle");
      return;
    }

    setError("");
    setStatus("sending");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: "New enquiry from apexphotoclub website",
          from_name: "apexphotoclub Website",
          name: cleanName,
          phone: cleanPhone,
          shoot_type: shootType,
          event_date: eventDate || "Not decided",
          message: message.trim() || "-",
          botcheck,
        }),
      });

      const data = (await response.json()) as { success?: boolean };
      if (!response.ok || !data.success) {
        setStatus("error");
        return;
      }

      setStatus("sent");
      setName("");
      setPhone("");
      setShootType("Wedding");
      setEventDate("");
      setMessage("");
      setBotcheck(false);
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="section-pad">
      <div className="site-container">
        <SectionHeading
          eyebrow="Get in touch"
          title="Book your shoot with us"
          subtitle="Dates fill up fast in wedding season. Book yours today."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left info cards */}
          <div className="space-y-4 lg:col-span-5">
            <div className="studio-card p-5">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-tinted text-brand-red">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-brand-ink">
                    Call Us
                  </h3>
                  <div className="mt-2 space-y-1.5 text-sm">
                    {siteConfig.phones.map((item) => (
                      <div key={item.tel}>
                        <span className="text-brand-muted">{item.label}: </span>
                        <a
                          href={`tel:${item.tel}`}
                          className="font-medium text-brand-ink hover:text-brand-red"
                        >
                          {item.display}
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="studio-card p-5">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-tinted text-brand-red">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-brand-ink">
                    Email
                  </h3>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="mt-1 inline-block text-sm font-medium text-brand-ink hover:text-brand-red"
                  >
                    {siteConfig.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="studio-card p-5">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-tinted text-brand-red">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-brand-ink">
                    Studio address
                  </h3>
                  <p className="mt-1 text-sm text-brand-muted">
                    {siteConfig.fullAddress}
                  </p>
                  <a
                    href={siteConfig.social.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-block text-xs font-semibold uppercase tracking-wider text-brand-red hover:underline"
                  >
                    Get Directions →
                  </a>
                </div>
              </div>
            </div>

            <div className="studio-card p-5">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-tinted text-brand-red">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-brand-ink">
                    Studio hours
                  </h3>
                  <p className="mt-1 text-sm text-brand-muted">
                    {siteConfig.hours}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right enquiry form */}
          <div className="studio-card p-6 sm:p-8 lg:col-span-7">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Hidden spam-protection checkbox for Web3Forms */}
              <input
                type="checkbox"
                name="botcheck"
                checked={botcheck}
                onChange={(e) => setBotcheck(e.target.checked)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
                style={{ display: "none" }}
              />
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="booking-name"
                    className="block text-sm font-medium text-brand-ink"
                  >
                    Your Name <span className="text-brand-red">*</span>
                  </label>
                  <input
                    id="booking-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Aarav Sharma"
                    className="mt-1.5 w-full rounded-xl border border-brand-border bg-brand-cream px-4 py-3 text-sm text-brand-ink placeholder:text-brand-muted/70 focus:border-brand-red focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-phone"
                    className="block text-sm font-medium text-brand-ink"
                  >
                    Phone / WhatsApp <span className="text-brand-red">*</span>
                  </label>
                  <input
                    id="booking-phone"
                    name="phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="mt-1.5 w-full rounded-xl border border-brand-border bg-brand-cream px-4 py-3 text-sm text-brand-ink placeholder:text-brand-muted/70 focus:border-brand-red focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="booking-shoot-type"
                    className="block text-sm font-medium text-brand-ink"
                  >
                    Shoot Type
                  </label>
                  <select
                    id="booking-shoot-type"
                    name="shootType"
                    value={shootType}
                    onChange={(e) => setShootType(e.target.value as ShootType)}
                    className="mt-1.5 w-full rounded-xl border border-brand-border bg-brand-cream px-4 py-3 text-sm text-brand-ink focus:border-brand-red focus:outline-none"
                  >
                    {shootOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="booking-date"
                    className="block text-sm font-medium text-brand-ink"
                  >
                    Event Date
                  </label>
                  <input
                    id="booking-date"
                    name="eventDate"
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-brand-border bg-brand-cream px-4 py-3 text-sm text-brand-ink focus:border-brand-red focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="booking-message"
                  className="block text-sm font-medium text-brand-ink"
                >
                  Tell us about your event
                </label>
                <textarea
                  id="booking-message"
                  name="message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Venue, number of days, or any ideas you have in mind..."
                  className="mt-1.5 w-full rounded-xl border border-brand-border bg-brand-cream px-4 py-3 text-sm text-brand-ink placeholder:text-brand-muted/70 focus:border-brand-red focus:outline-none"
                />
              </div>

              {error && (
                <p
                  role="alert"
                  className="text-center text-sm font-medium text-brand-red"
                >
                  {error}
                </p>
              )}

              {/* Centered submit button */}
              <div className="mt-2 flex justify-center">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-red px-8 py-3.5 text-sm font-semibold text-white shadow-[0_10px_25px_rgba(224,36,43,0.35)] transition duration-200 hover:-translate-y-0.5 hover:bg-brand-red-hover disabled:cursor-not-allowed disabled:opacity-70 min-[481px]:w-auto"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  {status === "sending" ? "Sending..." : "Send enquiry"}
                </button>
              </div>

              <p className="text-center text-[13px] text-brand-muted">
                We&apos;ll get back to you within a few hours.
              </p>

              {status === "sent" && (
                <p
                  role="status"
                  className="text-center text-sm font-medium text-emerald-600 dark:text-emerald-400"
                >
                  Thank you! We&apos;ve received your enquiry and will get back
                  to you within a few hours.
                </p>
              )}

              {status === "error" && (
                <p
                  role="alert"
                  className="text-center text-sm font-medium text-brand-red"
                >
                  Something went wrong. Please{" "}
                  <a
                    href="https://wa.me/918815161755"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:opacity-80"
                  >
                    WhatsApp us directly
                  </a>
                  .
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
