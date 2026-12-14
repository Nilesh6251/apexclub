"use client";

import React from "react";
import { Play } from "lucide-react";
import type { FilmItem } from "@/data/films";
import { siteConfig } from "@/data/site";
import Modal from "./Modal";

interface VideoModalProps {
  film: FilmItem | null;
  onClose: () => void;
}

export default function VideoModal({ film, onClose }: VideoModalProps) {
  const isPlaceholderId = !film?.youtubeId || film.youtubeId === "REPLACE_ME";

  return (
    <Modal
      isOpen={Boolean(film)}
      onClose={onClose}
      ariaLabel={film ? `${film.title} video player` : "Video player"}
      maxWidthClass="max-w-4xl"
      darkOverlay
    >
      {film && (
        <div className="p-4 sm:p-6">
          <div className="mb-3 pr-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-red">
              {film.category} · {film.duration}
            </p>
            <h3 className="font-serif text-xl font-semibold text-brand-ink sm:text-2xl">
              {film.title}
            </h3>
          </div>

          {isPlaceholderId ? (
            <div className="flex aspect-video w-full flex-col items-center justify-center rounded-xl border border-brand-border bg-brand-tinted p-6 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-red text-white shadow-lg">
                <Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true" />
              </div>
              <p className="mt-4 font-serif text-2xl font-semibold text-brand-ink">
                Film preview coming soon
              </p>
              <p className="mt-2 max-w-md text-sm text-brand-muted">
                Replace <code className="font-mono">youtubeId</code> in{" "}
                <code className="font-mono">/data/films.ts</code> with your
                YouTube video ID to embed this film here.
              </p>
              <a
                href={siteConfig.social.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary mt-5 text-sm"
              >
                Watch on YouTube
              </a>
            </div>
          ) : (
            <div className="aspect-video w-full overflow-hidden rounded-xl border border-brand-border bg-black">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${film.youtubeId}?autoplay=1&rel=0`}
                title={film.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
          )}
        </div>
      )}
    </Modal>
  );
}
