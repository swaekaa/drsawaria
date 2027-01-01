"use client";

import {
  CheckCircle2,
  Headphones,
  Maximize2,
  Minimize2,
  Play,
  Square,
  Video,
  X,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Badge } from "@/components/common/Badge";
import { getBlurDataUrl } from "@/lib/blur-placeholders";
import type { MediaFeatureItem } from "@/lib/media";

interface MediaPlayerCardProps {
  item: MediaFeatureItem;
  isPlaying?: boolean;
  onPlay?: () => void;
  onStop?: () => void;
}

/**
 * Interactive video card that plays media inline inside its section frame with
 * compact top-right fullscreen and close controls.
 */
export function MediaPlayerCard({
  item,
  isPlaying: controlledPlaying,
  onPlay,
  onStop,
}: MediaPlayerCardProps) {
  const [internalPlaying, setInternalPlaying] = useState(false);
  const [isNativeFullscreen, setIsNativeFullscreen] = useState(false);
  const [isExpandedFallback, setIsExpandedFallback] = useState(false);
  const [frameWidth, setFrameWidth] = useState(0);
  const playerContainerRef = useRef<HTMLDivElement>(null);
  const frameBoxRef = useRef<HTMLDivElement>(null);

  const isPodcast = item.format === "podcast";
  const isPlaying = controlledPlaying ?? internalPlaying;
  const effectiveExpandedFallback = isPlaying && isExpandedFallback;
  const isFullscreen =
    isPlaying && (isNativeFullscreen || effectiveExpandedFallback);
  const blurDataURL = getBlurDataUrl(item.thumbnailUrl);
  const minDriveWidth = isPodcast ? 800 : 460;
  const aspectRatio = isPodcast ? 16 / 9 : 9 / 17.2;

  useEffect(() => {
    if (!isPlaying) return;
    const node = frameBoxRef.current;
    if (!node) return;

    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (entry) {
        setFrameWidth(entry.contentRect.width);
      }
    });

    observer.observe(node);
    return () => observer.disconnect();
  }, [isPlaying, isFullscreen]);

  useEffect(() => {
    const syncFullscreen = () => {
      const el = playerContainerRef.current;
      const doc = document as Document & {
        webkitFullscreenElement?: Element | null;
      };
      const active =
        el !== null &&
        (document.fullscreenElement === el ||
          doc.webkitFullscreenElement === el);
      setIsNativeFullscreen(active);
    };

    document.addEventListener("fullscreenchange", syncFullscreen);
    document.addEventListener("webkitfullscreenchange", syncFullscreen);
    return () => {
      document.removeEventListener("fullscreenchange", syncFullscreen);
      document.removeEventListener("webkitfullscreenchange", syncFullscreen);
    };
  }, []);

  useEffect(() => {
    if (!effectiveExpandedFallback) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsExpandedFallback(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [effectiveExpandedFallback]);

  const handleToggleFullscreen = async () => {
    const el = playerContainerRef.current;
    if (!el) return;

    const doc = document as Document & {
      webkitFullscreenElement?: Element | null;
      webkitExitFullscreen?: () => Promise<void> | void;
    };

    if (document.fullscreenElement === el) {
      await document.exitFullscreen().catch(() => {});
      return;
    }

    if (doc.webkitFullscreenElement === el && doc.webkitExitFullscreen) {
      await Promise.resolve(doc.webkitExitFullscreen()).catch(() => {});
      return;
    }

    if (effectiveExpandedFallback) {
      setIsExpandedFallback(false);
      return;
    }

    const webkitEl = el as HTMLDivElement & {
      webkitRequestFullscreen?: () => Promise<void> | void;
    };

    if (typeof el.requestFullscreen === "function") {
      try {
        await el.requestFullscreen();
        return;
      } catch {
        // Fall through to viewport expansion if browser blocks element fullscreen
      }
    } else if (typeof webkitEl.webkitRequestFullscreen === "function") {
      try {
        await webkitEl.webkitRequestFullscreen();
        return;
      } catch {
        // Fall through to viewport expansion
      }
    }

    setIsExpandedFallback(true);
  };

  const handlePlay = () => {
    const currentWidth = playerContainerRef.current?.clientWidth ?? 0;
    if (currentWidth > 0) {
      setFrameWidth(currentWidth);
    }
    setIsExpandedFallback(false);
    if (onPlay) {
      onPlay();
    } else {
      setInternalPlaying(true);
    }
  };

  const handleStop = () => {
    const el = playerContainerRef.current;
    const doc = document as Document & {
      webkitFullscreenElement?: Element | null;
      webkitExitFullscreen?: () => Promise<void> | void;
    };

    if (el && document.fullscreenElement === el) {
      document.exitFullscreen().catch(() => {});
    } else if (
      el &&
      doc.webkitFullscreenElement === el &&
      doc.webkitExitFullscreen
    ) {
      Promise.resolve(doc.webkitExitFullscreen()).catch(() => {});
    }

    setIsExpandedFallback(false);
    if (onStop) {
      onStop();
    } else {
      setInternalPlaying(false);
    }
  };

  const mediaAspectClass = isPodcast ? "aspect-video" : "aspect-[9/17.2]";

  return (
    <article className="flex h-full w-full flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-300 hover:border-primary/35">
      <div
        ref={playerContainerRef}
        className={
          effectiveExpandedFallback
            ? "fixed inset-0 z-50 flex items-center justify-center bg-black p-2"
            : isNativeFullscreen
              ? "flex h-screen w-screen items-center justify-center bg-black"
              : `relative w-full overflow-hidden border-b border-border/80 bg-[#121C19] ${mediaAspectClass}`
        }
      >
        {isPlaying ? (
          <>
            <div
              className={`absolute z-20 flex items-center gap-0.5 rounded-full border border-white/25 bg-[#121C19] p-1 text-white shadow-sm ${
                isFullscreen ? "top-3 right-3" : "top-[5px] right-[5px]"
              }`}
            >
              <button
                type="button"
                onClick={handleToggleFullscreen}
                aria-label={
                  isFullscreen
                    ? `Exit full screen for ${item.title}`
                    : `Full screen ${item.title}`
                }
                title={isFullscreen ? "Exit full screen" : "Full screen"}
                className={`inline-flex cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                  isFullscreen ? "h-8 w-8" : "h-6 w-6"
                }`}
              >
                {isFullscreen ? (
                  <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Maximize2 className="h-3 w-3" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                onClick={handleStop}
                aria-label={`Close ${item.title} player`}
                title="Close video"
                className={`inline-flex cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                  isFullscreen ? "h-8 w-8" : "h-6 w-6"
                }`}
              >
                <X className={isFullscreen ? "h-3.5 w-3.5" : "h-3 w-3"} aria-hidden="true" />
              </button>
            </div>

            <div
              ref={frameBoxRef}
              style={
                isFullscreen
                  ? {
                      width: isPodcast
                        ? "min(98vw, 72rem, calc(96dvh * 16 / 9))"
                        : "min(96vw, 28rem, calc(96dvh * 9 / 17.2))",
                    }
                  : undefined
              }
              className={
                isFullscreen
                  ? `relative overflow-hidden bg-black ${mediaAspectClass}`
                  : "relative h-full w-full overflow-hidden bg-black"
              }
            >
              {(() => {
                const effectiveWidth =
                  frameWidth || (isPodcast ? 480 : 250);
                const needsScale = effectiveWidth < minDriveWidth;
                const scale = needsScale ? effectiveWidth / minDriveWidth : 1;
                const virtualHeight = Math.round(minDriveWidth / aspectRatio);

                return (
                  <iframe
                    src={item.embedUrl}
                    title={item.title}
                    allow="autoplay; fullscreen"
                    allowFullScreen
                    style={
                      needsScale
                        ? {
                            width: `${minDriveWidth}px`,
                            height: `${virtualHeight}px`,
                            transform: `scale(${scale})`,
                            transformOrigin: "top left",
                          }
                        : undefined
                    }
                    className={
                      needsScale
                        ? "block border-0 bg-black"
                        : "block h-full w-full border-0 bg-black"
                    }
                  />
                );
              })()}
            </div>
          </>
        ) : (
          <button
            type="button"
            onClick={handlePlay}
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
              className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent transition-opacity duration-300 group-hover:opacity-90"
            />
            <span className="absolute top-2 left-2 inline-flex items-center gap-1 rounded-full border border-white/25 bg-[#234B43]/90 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.07em] text-white backdrop-blur-sm sm:top-2.5 sm:left-2.5 sm:px-2.5 sm:text-[10px]">
              {isPodcast ? (
                <Headphones className="h-2.5 w-2.5 text-secondary" aria-hidden="true" />
              ) : (
                <Video className="h-2.5 w-2.5 text-secondary" aria-hidden="true" />
              )}
              <span>{item.formatLabel}</span>
            </span>

            <span className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/50 bg-white/95 text-primary shadow-md transition-transform duration-300 group-hover:scale-110 sm:h-11 sm:w-11">
                <Play className="ml-0.5 h-3.5 w-3.5 fill-current sm:h-4 sm:w-4" aria-hidden="true" />
              </span>
            </span>
          </button>
        )}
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

        <div className="flex items-center justify-between gap-3 border-t border-border/70 pt-3.5 text-sm">
          {isPlaying ? (
            <button
              type="button"
              onClick={handleStop}
              className="inline-flex cursor-pointer items-center gap-1.5 font-medium text-muted hover:text-foreground hover:underline underline-offset-4"
            >
              <Square className="h-3 w-3 fill-current" aria-hidden="true" />
              <span>{isPodcast ? "Stop Episode" : "Stop Clip"}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handlePlay}
              className="inline-flex cursor-pointer items-center gap-1.5 font-medium text-primary hover:underline underline-offset-4"
            >
              <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
              <span>{isPodcast ? "Watch Episode" : "Watch Clip"}</span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
