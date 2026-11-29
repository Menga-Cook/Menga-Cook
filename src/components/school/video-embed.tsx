"use client";

import { useState } from "react";
import type { Video } from "@/lib/school/types";

/**
 * Shows the author's own YouTube player, loaded only on tap (no YouTube
 * requests or cookies until then). The video stays on YouTube; we only embed it.
 */
export function VideoEmbed({ video }: { video: Video }) {
  const [open, setOpen] = useState(false);
  const watchUrl = `https://www.youtube.com/watch?v=${video.youtubeId}`;

  return (
    <figure className="flex flex-col gap-2">
      <div className="relative aspect-video overflow-hidden rounded-md border border-line bg-ink">
        {open ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 size-full"
          />
        ) : (
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="group absolute inset-0 flex items-center justify-center"
            aria-label={`Guarda il video: ${video.title}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- remote thumbnail, static export */}
            <img
              src={`https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`}
              alt=""
              loading="lazy"
              className="absolute inset-0 size-full object-cover opacity-80"
            />
            <span className="relative flex size-16 items-center justify-center rounded-full bg-brand text-white shadow-[0_3px_0_var(--color-brand-dark)] group-hover:scale-105">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
          </button>
        )}
      </div>
      <figcaption className="text-xs leading-snug text-muted">
        Video: «{video.title}», dal canale dell&apos;autore su YouTube.{" "}
        <a href={watchUrl} target="_blank" rel="noopener noreferrer" className="font-bold text-brand underline">
          Apri su YouTube
        </a>
      </figcaption>
    </figure>
  );
}

/** Fallback when we have no chosen video: a YouTube search, free and always up to date. */
export function VideoSearchLink({ query }: { query: string }) {
  return (
    <a
      href={`https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-center gap-2 rounded-full border border-line bg-card px-4 py-2.5 text-sm font-bold text-ink"
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-brand" aria-hidden="true">
        <path d="M8 5v14l11-7z" />
      </svg>
      Cerca un video su YouTube
    </a>
  );
}
