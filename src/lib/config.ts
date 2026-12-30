import type { SiteConfig } from "./types";

/**
 * Centralized practice configuration.
 * Keep all phone numbers, WhatsApp targets, domain settings, and navigation
 * in this file rather than hardcoding across UI components.
 */
export const SITE_CONFIG: SiteConfig = {
  domain: "drsawaria.online",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://www.drsawaria.online",
  // TODO: Confirm preferred official brand title ("Dr. Sawaria's Clinic" vs "Dr. Sawaria's Child & Newborn Clinic")
  brandName: "Dr. Sawaria's Clinic",
  shortBrandName: "Dr. Sawaria",
  tagline: "Compassionate Pediatric & Newborn Care in Thane",
  description:
    "Pediatric and newborn healthcare by Dr. Namish Sawaria (MBBS, DCH, DNB) across two clinics in Thane West, near Hiranandani Estate and in Waghbil.",
  contact: {
    // Verified on https://drsawaria.com/contact
    primaryPhone: process.env.NEXT_PUBLIC_PRIMARY_PHONE || "+91 9321075099",
    secondaryPhone: process.env.NEXT_PUBLIC_SECONDARY_PHONE || "022-46197032",
    // TODO: Confirm whether +91 9321075099 is the active WhatsApp number for both clinics
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919321075099",
    // TODO: Confirm official clinic contact email address (none published on drsawaria.com)
    email: process.env.NEXT_PUBLIC_CLINIC_EMAIL || undefined,
  },
  social: {
    // TODO: Add verified social media profile links when provided
    instagram: undefined,
    facebook: undefined,
    linkedin: undefined,
    googleBusiness:
      "https://www.google.com/search?q=dr+namish+sawaria#lrd=0x3be7bbc74a083daf:0x62ffa3e14f0a86b2,1,,,,",
  },
  navigation: [
    { label: "Home", href: "/" },
    { label: "About Doctor", href: "/about" },
    { label: "Specialities", href: "/specialities" },
    { label: "Our Clinics", href: "/clinics" },
    { label: "Contact", href: "/contact" },
  ],
  legal: {
    copyrightHolder: "Dr. Namish Sawaria's Clinic",
  },
};

export function formatTelHref(phone: string): string {
  const cleaned = phone.replace(/[^\d+]/g, "");
  return `tel:${cleaned}`;
}

export function formatWhatsAppHref(
  whatsappNumber: string,
  message: string
): string {
  const digits = whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
