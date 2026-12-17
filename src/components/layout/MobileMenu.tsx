"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Calendar, Phone, X } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";
import { Button } from "@/components/common/Button";
import { CLINIC_LOCATIONS } from "@/lib/clinics";
import { formatTelHref, SITE_CONFIG } from "@/lib/config";

interface MobileMenuProps {
  isOpen: boolean;
  pathname: string;
  onClose: () => void;
}

/**
 * Accessible slide-over mobile navigation drawer with active states and quick contact actions.
 */
export function MobileMenu({ isOpen, pathname, onClose }: MobileMenuProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen ? (
        <div
          id="mobile-navigation-drawer"
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-foreground/35 backdrop-blur-[2px]"
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.nav
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Primary mobile"
            className="fixed inset-y-0 right-0 flex w-full max-w-sm flex-col justify-between overflow-y-auto border-l border-border bg-background p-6"
          >
            <div className="space-y-8">
              <div className="flex items-center justify-between border-b border-border pb-4">
                <div>
                  <p className="font-serif text-xl text-primary">
                    {SITE_CONFIG.shortBrandName}
                  </p>
                  <p className="text-xs text-muted">
                    Pediatric & Newborn Care
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close navigation menu"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-foreground hover:border-primary hover:text-primary"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <ul className="space-y-1">
                {SITE_CONFIG.navigation.map((item) => {
                  const isActive =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.href);

                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={onClose}
                        aria-current={isActive ? "page" : undefined}
                        className={`flex items-center justify-between rounded-xl px-4 py-3 text-base transition-colors ${
                          isActive
                            ? "bg-primary/8 font-semibold text-primary"
                            : "text-foreground hover:bg-surface hover:text-primary"
                        }`}
                      >
                        <span>{item.label}</span>
                        {isActive ? (
                          <span
                            className="h-1.5 w-1.5 rounded-full bg-accent"
                            aria-hidden="true"
                          />
                        ) : null}
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <div className="space-y-3 border-t border-border pt-6">
                <Button
                  href="/contact#appointment-inquiry"
                  fullWidth
                  onClick={onClose}
                  leftIcon={<Calendar className="h-4 w-4" aria-hidden="true" />}
                >
                  Book Appointment
                </Button>
                <Button
                  href={formatTelHref(SITE_CONFIG.contact.primaryPhone)}
                  variant="secondary"
                  fullWidth
                  leftIcon={<Phone className="h-4 w-4" aria-hidden="true" />}
                >
                  Call {SITE_CONFIG.contact.primaryPhone}
                </Button>
              </div>
            </div>

            <div className="mt-8 space-y-2 border-t border-border pt-5 text-[13px] text-muted">
              <p className="font-semibold uppercase tracking-wider text-foreground">
                Thane West Clinics
              </p>
              {CLINIC_LOCATIONS.map((clinic) => (
                <p key={clinic.id}>
                  <span className="font-medium text-foreground">
                    {clinic.address.building}:
                  </span>{" "}
                  {clinic.address.unit}, {clinic.address.area}
                </p>
              ))}
            </div>
          </motion.nav>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
