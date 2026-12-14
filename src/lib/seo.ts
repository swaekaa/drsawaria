import type { Metadata } from "next";
import { CLINIC_LOCATIONS } from "./clinics";
import { SITE_CONFIG } from "./config";
import { DOCTOR_PROFILE } from "./doctor";
import type { ClinicLocation } from "./types";

interface PageMetadataOptions {
  title: string;
  description: string;
  path?: string;
}

export function buildPageMetadata({
  title,
  description,
  path = "/",
}: PageMetadataOptions): Metadata {
  const canonicalUrl = new URL(path, SITE_CONFIG.siteUrl).toString();

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: SITE_CONFIG.brandName,
      locale: "en_IN",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export function buildWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_CONFIG.brandName,
    url: SITE_CONFIG.siteUrl,
    description: SITE_CONFIG.description,
    inLanguage: "en-IN",
  };
}

export function buildPhysicianSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Physician",
    name: DOCTOR_PROFILE.fullName,
    url: `${SITE_CONFIG.siteUrl}/about`,
    medicalSpecialty: ["Pediatrics", "Neonatology"],
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "G.S. Medical College & KEM Hospital, Mumbai",
    },
    hospitalAffiliation: {
      "@type": "Hospital",
      name: "L.H. Hiranandani Hospital, Thane",
    },
    telephone: SITE_CONFIG.contact.primaryPhone,
  };
}

export function buildMedicalClinicSchema(clinic: ClinicLocation) {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    name: clinic.name,
    url: `${SITE_CONFIG.siteUrl}/clinics`,
    telephone: clinic.phone || SITE_CONFIG.contact.primaryPhone,
    medicalSpecialty: "Pediatrics",
    address: {
      "@type": "PostalAddress",
      streetAddress: `${clinic.address.unit}, ${clinic.address.building}`,
      addressLocality: clinic.address.area,
      addressRegion: clinic.address.state,
      ...(clinic.address.postalCode
        ? { postalCode: clinic.address.postalCode }
        : {}),
      addressCountry: "IN",
    },
  };
}

export function buildAllClinicSchemas() {
  return CLINIC_LOCATIONS.map(buildMedicalClinicSchema);
}

export function buildBreadcrumbSchema(
  items: readonly { name: string; path: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: new URL(item.path, SITE_CONFIG.siteUrl).toString(),
    })),
  };
}
