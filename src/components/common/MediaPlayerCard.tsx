"use client";

import { CheckCircle2, Headphones, Play, Video, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Badge } from "@/components/common/Badge";
import { getBlurDataUrl } from "@/lib/blur-placeholders";
import type { MediaFeatureItem } from "@/lib/media";

interface MediaPlayerCardProps {
  item: MediaFeatureItem;
}

/**
 * Interactive video card with optimized blur-placeholder poster and a dedicated
 * theater lightbox modal for clean, properly proportioned podcast and clip playback.
 */
export function MediaPlayerCard({ item }: MediaPlayerCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const isPodcast = item.format === "podcast";
  const blurDataURL = getBlurDataUrl(item.thumbnailUrl);
  const modalTitleId = `media-modal-title-${item.id}`;

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  return (
    <>
      <article className="flex h-full w-full flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-300 hover:border-primary/35">
        <div
          className={`relative w-full overflow-hidden border-b border-border/80 bg-[#1B2A26] ${
            isPodcast ? "aspect-video" : "aspect-[9/16]"
          }`}
        >
          <button
            type="button"
            onClick={() => setIsOpen(true)}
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
                  ? "(max-width: 1024px) 100vw, 50vw"
                  : "(max-width: 640px) 100vw, 24vw"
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
        </div>

        <div
          className={`flex flex-1 flex-col justify-between gap-4 ${
            isPodcast ? "px-6 pt-6 pb-5 sm:px-7 sm:pt-7 sm:pb-5" : "p-5"
          }`}
        >
          <div className="space-y-2.5">
            <div
              className={
                isPodcast
                  ? "flex flex-wrap items-center gap-2"
                  : "flex flex-col items-start gap-1.5"
              }
            >
              <Badge tone={isPodcast ? "terracotta" : "sage"}>{item.series}</Badge>
              <span className="text-[13px] font-medium text-muted">
                {item.topic}
              </span>
            </div>

            <h3
              className={`font-serif leading-snug text-foreground ${
                isPodcast ? "text-2xl sm:text-[26px]" : "min-h-[3.125rem] text-lg"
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

          <div className="flex items-center border-t border-border/70 pt-3.5 text-sm">
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className="inline-flex cursor-pointer items-center gap-1.5 font-medium text-primary hover:underline underline-offset-4"
            >
              <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
              <span>{isPodcast ? "Watch Episode" : "Watch Clip"}</span>
            </button>
          </div>
        </div>
      </article>

      {isOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby={modalTitleId}
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#121C19]/85 p-4 backdrop-blur-sm sm:p-6"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className={`w-full overflow-hidden rounded-2xl border border-white/15 bg-[#121C19] shadow-2xl ${
              isPodcast ? "max-w-4xl" : "max-w-[390px]"
            }`}
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 bg-[#1B2A26] px-4 py-3 sm:px-5">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-secondary">
                  {item.formatLabel}
                </p>
                <h4
                  id={modalTitleId}
                  className="truncate font-serif text-base text-white sm:text-lg"
                >
                  {item.title}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label={`Close ${item.title} player`}
                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div
              className={`w-full bg-black ${
                isPodcast ? "aspect-video" : "aspect-[9/17.5] max-h-[78vh]"
              }`}
            >
              <iframe
                src={item.embedUrl}
                title={item.title}
                allow="autoplay; fullscreen"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
