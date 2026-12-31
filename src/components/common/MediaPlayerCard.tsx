"use client";

import { CheckCircle2, ExternalLink, Headphones, Play, Video, X } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { Badge } from "@/components/common/Badge";
import { getBlurDataUrl } from "@/lib/blur-placeholders";
import type { MediaFeatureItem } from "@/lib/media";

interface MediaPlayerCardProps {
  item: MediaFeatureItem;
}

/**
 * Interactive click-to-play video card for Google Drive podcast episodes and vertical clips.
 * Renders an optimized blur-placeholder poster until clicked so initial page loads stay fast.
 */
export function MediaPlayerCard({ item }: MediaPlayerCardProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const isPodcast = item.format === "podcast";
  const blurDataURL = getBlurDataUrl(item.thumbnailUrl);

  return (
    <article className="flex h-full w-full flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-300 hover:border-primary/35">
      <div
        className={`relative w-full overflow-hidden border-b border-border/80 bg-[#1B2A26] ${
          isPodcast ? "aspect-video" : "aspect-[9/16]"
        }`}
      >
        {isPlaying ? (
          <>
            <iframe
              src={item.embedUrl}
              title={item.title}
              allow="autoplay; fullscreen"
              allowFullScreen
              className="h-full w-full border-0"
            />
            <button
              type="button"
              onClick={() => setIsPlaying(false)}
              aria-label={`Close ${item.title} player`}
              className="absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#1B2A26]/85 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm transition-colors hover:bg-[#1B2A26]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Close</span>
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={() => setIsPlaying(true)}
            aria-label={`Play ${item.title}`}
            className="group relative block h-full w-full cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset"
          >
            <Image
              src={item.thumbnailUrl}
              alt={item.thumbnailAlt}
              fill
              placeholder={blurDataURL ? "blur" : undefined}
              blurDataURL={blurDataURL}
              sizes={
                isPodcast
                  ? "(max-width: 1024px) 100vw, 58vw"
                  : "(max-width: 640px) 50vw, 22vw"
              }
              className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent transition-opacity duration-300 group-hover:opacity-90"
            />
            <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#234B43]/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-white backdrop-blur-sm">
              {isPodcast ? (
                <Headphones className="h-3 w-3 text-secondary" aria-hidden="true" />
              ) : (
                <Video className="h-3 w-3 text-secondary" aria-hidden="true" />
              )}
              <span>{item.formatLabel}</span>
            </span>

            <span className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/50 bg-white/95 text-primary shadow-md transition-transform duration-300 group-hover:scale-110">
                <Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true" />
              </span>
            </span>
          </button>
        )}
      </div>

      <div
        className={`flex flex-1 flex-col justify-between gap-4 ${
          isPodcast ? "p-6 sm:p-7" : "p-4 sm:p-5"
        }`}
      >
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone={isPodcast ? "terracotta" : "sage"}>{item.series}</Badge>
            <span className="text-[13px] font-medium text-muted">
              {item.topic}
            </span>
          </div>

          <h3
            className={`font-serif leading-snug text-foreground ${
              isPodcast ? "text-2xl sm:text-[26px]" : "text-lg"
            }`}
          >
            {item.title}
          </h3>

          <p className="text-sm leading-relaxed text-muted">{item.summary}</p>

          {item.highlights && item.highlights.length > 0 ? (
            <ul className="space-y-1.5 pt-1 text-sm text-foreground">
              {item.highlights.map((point) => (
                <li key={point} className="flex items-start gap-2">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-3.5 text-sm">
          <button
            type="button"
            onClick={() => setIsPlaying((prev) => !prev)}
            className="inline-flex items-center gap-1.5 font-medium text-primary hover:underline underline-offset-4 cursor-pointer"
          >
            <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            <span>
              {isPlaying
                ? "Show Cover"
                : isPodcast
                  ? "Watch Episode"
                  : "Watch Clip"}
            </span>
          </button>

          <a
            href={item.driveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[13px] font-medium text-muted hover:text-primary hover:underline underline-offset-4"
          >
            <span>Open in Drive</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}
