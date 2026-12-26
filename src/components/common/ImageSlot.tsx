import { ImageIcon } from "lucide-react";
import Image from "next/image";
import { getBlurDataUrl } from "@/lib/blur-placeholders";

interface ImageSlotProps {
  src?: string;
  alt: string;
  aspectRatio?: "portrait" | "landscape" | "square";
  objectFit?: "cover" | "contain";
  objectPositionClass?: string;
  imageClassName?: string;
  placeholderTitle: string;
  placeholderHint: string;
  priority?: boolean;
  className?: string;
}

const ASPECT_CLASSES = {
  portrait: "aspect-[4/5]",
  landscape: "aspect-[4/3]",
  square: "aspect-square",
};

/**
 * Editorial image frame supporting Next.js optimized local photography,
 * custom focal zooming, and warm architectural placeholders.
 */
export function ImageSlot({
  src,
  alt,
  aspectRatio = "portrait",
  objectFit = "cover",
  objectPositionClass = "object-center",
  imageClassName = "",
  placeholderTitle,
  placeholderHint,
  priority = false,
  className = "",
}: ImageSlotProps) {
  const blurDataURL = src ? getBlurDataUrl(src) : undefined;
  const fitClass = objectFit === "contain" ? "object-contain bg-surface p-2" : "object-cover";

  return (
    <div
      className={`group relative overflow-hidden rounded-2xl border border-secondary/60 bg-surface-sage ${ASPECT_CLASSES[aspectRatio]} ${className}`.trim()}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          fetchPriority={priority ? "high" : undefined}
          placeholder={blurDataURL ? "blur" : undefined}
          blurDataURL={blurDataURL}
          sizes="(max-width: 768px) 100vw, 50vw"
          className={`${fitClass} transition-transform duration-300 ${objectPositionClass} ${imageClassName}`.trim()}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#FBF8F4] via-[#EEF3EE] to-[#F3E9E2] p-6 text-center sm:p-8"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-14 -right-14 h-44 w-44 rounded-full border border-accent/25 bg-accent/10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-16 -left-16 h-52 w-52 rounded-full border border-primary/15 bg-primary/5"
          />

          <div className="relative mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-accent/40 bg-surface text-primary">
            <ImageIcon className="h-5 w-5 text-accent-deep" aria-hidden="true" />
          </div>
          <p className="relative font-serif text-xl text-foreground">
            {placeholderTitle}
          </p>
          <p className="relative mt-2 max-w-xs text-[13px] leading-relaxed text-muted">
            {placeholderHint}
          </p>
        </div>
      )}
    </div>
  );
}
