"use client";

import {
  CheckCircle2,
  Headphones,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  Square,
  Video,
  Volume2,
  VolumeX,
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

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

/**
 * Interactive video card using native HTML5 video playback inline inside its
 * section frame with compact top-right fullscreen/close controls and a slim
 * bottom scrub bar.
 */
export function MediaPlayerCard({
  item,
  isPlaying: controlledPlaying,
  onPlay,
  onStop,
}: MediaPlayerCardProps) {
  const [hasStarted, setHasStarted] = useState(false);
  const [internalPlaying, setInternalPlaying] = useState(false);
  const [isVideoPaused, setIsVideoPaused] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isNativeFullscreen, setIsNativeFullscreen] = useState(false);
  const [isExpandedFallback, setIsExpandedFallback] = useState(false);

  const playerContainerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const isPodcast = item.format === "podcast";
  const isActive = controlledPlaying ?? internalPlaying;
  const effectiveExpandedFallback = hasStarted && isExpandedFallback;
  const isFullscreen =
    hasStarted && (isNativeFullscreen || effectiveExpandedFallback);
  const blurDataURL = getBlurDataUrl(item.thumbnailUrl);
  const aspectClass = isPodcast ? "aspect-video" : "aspect-[9/16]";

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !hasStarted) return;

    if (isActive) {
      if (video.paused) {
        video.play().catch(() => {});
      }
    } else if (!video.paused) {
      video.pause();
    }
  }, [isActive, hasStarted]);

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

  const startPlayback = () => {
    setIsExpandedFallback(false);
    setHasStarted(true);
    setIsVideoPaused(false);
    if (onPlay) {
      onPlay();
    } else {
      setInternalPlaying(true);
    }
    const video = videoRef.current;
    if (video && video.paused) {
      video.play().catch(() => {});
    }
  };

  const handleTogglePlayPause = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      if (onPlay) {
        onPlay();
      } else {
        setInternalPlaying(true);
      }
      video.play().catch(() => {});
    } else {
      video.pause();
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

    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }

    setIsExpandedFallback(false);
    setHasStarted(false);
    setCurrentTime(0);
    if (onStop) {
      onStop();
    } else {
      setInternalPlaying(false);
    }
  };

  const handleToggleFullscreen = async () => {
    const el = playerContainerRef.current;
    const video = videoRef.current as
      | (HTMLVideoElement & { webkitEnterFullscreen?: () => void })
      | null;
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
        // Fall through to native video fullscreen or viewport fallback
      }
    } else if (typeof webkitEl.webkitRequestFullscreen === "function") {
      try {
        await webkitEl.webkitRequestFullscreen();
        return;
      } catch {
        // Fall through to native video fullscreen or viewport fallback
      }
    }

    if (video && typeof video.webkitEnterFullscreen === "function") {
      try {
        video.webkitEnterFullscreen();
        return;
      } catch {
        // Fall through to viewport fallback
      }
    }

    setIsExpandedFallback(true);
  };

  const handleToggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  const handleSeek = (nextTime: number) => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  return (
    <article className="flex h-full w-full flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-colors duration-300 hover:border-primary/35">
      <div
        ref={playerContainerRef}
        className={
          effectiveExpandedFallback
            ? "fixed inset-0 z-50 flex items-center justify-center bg-black p-2"
            : isNativeFullscreen
              ? "flex h-screen w-screen items-center justify-center bg-black"
              : `relative w-full overflow-hidden border-b border-border/80 bg-black ${aspectClass}`
        }
      >
        {hasStarted ? (
          <div
            style={
              isFullscreen
                ? {
                    width: isPodcast
                      ? "min(98vw, 72rem, calc(96dvh * 16 / 9))"
                      : "min(96vw, 28rem, calc(96dvh * 9 / 16))",
                  }
                : undefined
            }
            className={`relative overflow-hidden bg-black ${
              isFullscreen ? aspectClass : "h-full w-full"
            }`}
          >
            <video
              ref={videoRef}
              src={item.videoUrl}
              poster={item.thumbnailUrl}
              playsInline
              preload="metadata"
              autoPlay
              onClick={handleTogglePlayPause}
              onPlay={() => {
                setIsVideoPaused(false);
                if (!isActive && onPlay) {
                  onPlay();
                }
              }}
              onPause={() => setIsVideoPaused(true)}
              onLoadedMetadata={(event) => {
                setDuration(event.currentTarget.duration || 0);
              }}
              onTimeUpdate={(event) => {
                setCurrentTime(event.currentTarget.currentTime);
              }}
              onEnded={() => setIsVideoPaused(true)}
              className="block h-full w-full cursor-pointer bg-black object-contain"
            />

            <div className="absolute top-1.5 right-1.5 z-20 flex items-center gap-0.5 rounded-full border border-white/20 bg-black/70 p-0.5 text-white backdrop-blur-sm">
              <button
                type="button"
                onClick={handleToggleFullscreen}
                aria-label={
                  isFullscreen
                    ? `Exit full screen for ${item.title}`
                    : `Full screen ${item.title}`
                }
                title={isFullscreen ? "Exit full screen" : "Full screen"}
                className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                {isFullscreen ? (
                  <Minimize2 className="h-3 w-3" aria-hidden="true" />
                ) : (
                  <Maximize2 className="h-3 w-3" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                onClick={handleStop}
                aria-label={`Close ${item.title} player`}
                title="Close video"
                className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <X className="h-3 w-3" aria-hidden="true" />
              </button>
            </div>

            {isVideoPaused ? (
              <button
                type="button"
                onClick={handleTogglePlayPause}
                aria-label={`Resume ${item.title}`}
                className="absolute inset-0 z-10 flex cursor-pointer items-center justify-center bg-black/20"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/50 bg-white/95 text-primary shadow-md">
                  <Play className="ml-0.5 h-4 w-4 fill-current" aria-hidden="true" />
                </span>
              </button>
            ) : null}

            <div className="absolute inset-x-0 bottom-0 z-20 flex items-center gap-1.5 bg-gradient-to-t from-black/80 via-black/40 to-transparent px-2.5 pt-4 pb-1.5 text-white">
              <button
                type="button"
                onClick={handleTogglePlayPause}
                aria-label={isVideoPaused ? "Play" : "Pause"}
                className="inline-flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-full hover:bg-white/20"
              >
                {isVideoPaused ? (
                  <Play className="ml-0.5 h-3 w-3 fill-current" aria-hidden="true" />
                ) : (
                  <Pause className="h-3 w-3 fill-current" aria-hidden="true" />
                )}
              </button>

              <input
                type="range"
                min={0}
                max={duration > 0 ? duration : 100}
                step={0.2}
                value={currentTime}
                onChange={(event) => handleSeek(Number(event.target.value))}
                aria-label="Seek video"
                className="h-1 flex-1 cursor-pointer accent-[#C98E76]"
              />

              <span className="shrink-0 text-[10px] tabular-nums text-white/90">
                {formatTime(currentTime)}
                {duration > 0 ? ` / ${formatTime(duration)}` : ""}
              </span>

              <button
                type="button"
                onClick={handleToggleMute}
                aria-label={isMuted ? "Unmute" : "Mute"}
                className="inline-flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-full hover:bg-white/20"
              >
                {isMuted ? (
                  <VolumeX className="h-3 w-3" aria-hidden="true" />
                ) : (
                  <Volume2 className="h-3 w-3" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={startPlayback}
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
          {hasStarted ? (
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
              onClick={startPlayback}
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
