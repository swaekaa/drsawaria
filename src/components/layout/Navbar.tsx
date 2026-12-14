"use client";

import { Calendar, Menu, Phone } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { formatTelHref, SITE_CONFIG } from "@/lib/config";
import { MobileMenu } from "./MobileMenu";

/**
 * Sticky editorial site header with scroll surface transition, active states, and mobile drawer.
 */
export function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
          isScrolled
            ? "border-b border-border bg-surface/95 backdrop-blur-md"
            : "border-b border-transparent bg-background/95"
        }`}
      >
        <Container className="flex h-20 items-center justify-between gap-4">
          <Link
            href="/"
            className="group flex items-center gap-3 focus-visible:rounded-lg"
            aria-label={`${SITE_CONFIG.brandName} — Home`}
          >
            <span
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-secondary/60 bg-primary text-white transition-colors group-hover:bg-primary-hover"
              aria-hidden="true"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-5 w-5"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 4v16" />
                <path d="M4 12h16" />
                <circle cx="12" cy="12" r="9" className="opacity-35" />
              </svg>
            </span>
            <span className="flex flex-col">
              <span className="font-serif text-xl leading-tight text-primary">
                {SITE_CONFIG.shortBrandName}
              </span>
              <span className="text-[0.6875rem] font-medium uppercase tracking-[0.12em] text-muted">
                Pediatric &amp; Newborn Care
              </span>
            </span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {SITE_CONFIG.navigation.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative rounded-full px-3.5 py-2 text-sm transition-colors ${
                    isActive
                      ? "font-semibold text-primary"
                      : "font-medium text-muted hover:text-primary"
                  }`}
                >
                  {item.label}
                  {isActive ? (
                    <span
                      className="absolute inset-x-4 bottom-1 h-0.5 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={formatTelHref(SITE_CONFIG.contact.primaryPhone)}
              className="hidden items-center gap-1.5 text-sm font-medium text-primary hover:text-accent-deep transition-colors xl:inline-flex"
            >
              <Phone className="h-3.5 w-3.5 text-accent-deep" aria-hidden="true" />
              <span>{SITE_CONFIG.contact.primaryPhone}</span>
            </a>

            <div className="hidden sm:block">
              <Button
                href="/contact#appointment-inquiry"
                size="sm"
                leftIcon={<Calendar className="h-4 w-4" aria-hidden="true" />}
              >
                Book Appointment
              </Button>
            </div>

            <button
              type="button"
              onClick={() => setIsMobileOpen(true)}
              aria-expanded={isMobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label="Open navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-foreground transition-colors hover:border-primary hover:text-primary lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </Container>
      </header>

      <MobileMenu
        isOpen={isMobileOpen}
        pathname={pathname}
        onClose={() => setIsMobileOpen(false)}
      />
    </>
  );
}
