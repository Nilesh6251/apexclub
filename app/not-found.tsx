import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-brand-cream px-6 text-center">
      <Image
        src="/logo.png"
        alt="apexphotoclub"
        width={1024}
        height={458}
        priority
        className="logo-adaptive mb-6 h-12 w-auto object-contain"
      />
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-red">
        404 · Out of frame
      </p>
      <h1 className="mt-3 font-serif text-4xl font-semibold text-brand-ink sm:text-5xl">
        This page couldn&apos;t be found
      </h1>
      <p className="mt-3 max-w-md text-sm text-brand-muted sm:text-base">
        The link may have moved or been removed. Let&apos;s take you back to the
        studio showcase.
      </p>
      <Link href="/" className="btn-primary mt-8 text-sm">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to home
      </Link>
    </main>
  );
}
