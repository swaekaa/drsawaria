import { ImageIcon } from "lucide-react";
import Image from "next/image";

interface ImageSlotProps {
  src?: string;
  alt: string;
  aspectRatio?: "portrait" | "landscape" | "square";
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
 * Editorial image frame supporting Next.js optimized local photography
 * and clean, clearly labelled placeholders until authentic photos are supplied.
 */
export function ImageSlot({
  src,
  alt,
  aspectRatio = "portrait",
  placeholderTitle,
  placeholderHint,
  priority = false,
  className = "",
}: ImageSlotProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-border bg-secondary/15 ${ASPECT_CLASSES[aspectRatio]} ${className}`.trim()}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-background via-secondary/15 to-secondary/30 p-6 text-center sm:p-8"
        >
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-secondary/60 bg-surface text-primary">
            <ImageIcon className="h-5 w-5" aria-hidden="true" />
          </div>
          <p className="font-serif text-lg text-foreground">
            {placeholderTitle}
          </p>
          <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-muted">
            {placeholderHint}
          </p>
        </div>
      )}
    </div>
  );
}
