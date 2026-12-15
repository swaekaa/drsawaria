"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X, ZoomIn } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

interface ImageLightboxProps {
  src: string;
  alt: string;
  caption?: string;
}

/**
 * Accessible click-to-zoom lightbox trigger and full-screen photo viewer.
 */
export function ImageLightbox({ src, alt, caption }: ImageLightboxProps) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label={`Zoom in image: ${alt}`}
        className="absolute top-3.5 right-3.5 z-10 inline-flex h-9 items-center gap-1.5 rounded-full border border-white/30 bg-foreground/65 px-3 text-xs font-medium text-white backdrop-blur-sm transition-colors hover:bg-primary"
      >
        <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Zoom</span>
      </button>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={caption || alt}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/85 p-4 backdrop-blur-sm sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-foreground"
            >
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close zoomed image"
                className="absolute top-3.5 right-3.5 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-foreground/80 text-white transition-colors hover:bg-primary"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>

              <div className="relative h-[72vh] w-full bg-black/30 sm:h-[78vh]">
                <Image
                  src={src}
                  alt={alt}
                  fill
                  sizes="100vw"
                  className="object-contain p-2 sm:p-4"
                />
              </div>

              {caption || alt ? (
                <div className="border-t border-white/10 bg-foreground px-5 py-3 text-xs text-white/85 sm:text-sm">
                  {caption || alt}
                </div>
              ) : null}
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
