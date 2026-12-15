import { SITE_CONFIG } from "./config";
import type { ClinicId, ClinicLocation } from "./types";

/**
 * Independent clinic data for Dr. Sawaria's two Thane West locations.
 * Sourced strictly from https://drsawaria.com/contact and initial project brief.
 */
export const CLINIC_LOCATIONS: readonly ClinicLocation[] = [
  {
    id: "rosa-manhattan",
    slug: "rosa-manhattan-hiranandani-estate",
    label: "New Clinic, Near Hiranandani Estate",
    // TODO: Confirm official clinic subtitle/display name for Rosa Manhattan location
    name: "Dr. Sawaria's Child & Newborn Clinic (Rosa Manhattan)",
    isPrimary: true,
    address: {
      building: "Rosa Manhattan",
      unit: "Office 1, 1st Floor",
      landmark: "Near Hiranandani Estate",
      area: "Waghbil, Thane West",
      city: "Thane",
      state: "Maharashtra",
      postalCode: "400607",
    },
    formattedAddress:
      "Rosa Manhattan, Office 1, 1st Floor, Near Hiranandani Estate, Waghbil, Thane West, Thane, Maharashtra 400607",
    // TODO: Confirm whether +91 9321075099 and 022-46197032 are shared across both clinics or clinic-specific
    phone: SITE_CONFIG.contact.primaryPhone,
    landline: SITE_CONFIG.contact.secondaryPhone,
    whatsappNumber: SITE_CONFIG.contact.whatsappNumber,
    email: SITE_CONFIG.contact.email,
    timings: [
      {
        days: "Monday to Friday",
        sessions: ["9:00 AM to 12:30 PM", "4:00 PM to 7:30 PM"],
      },
      {
        days: "Saturday",
        sessions: ["9:00 AM to 1:30 PM", "4:00 PM to 8:00 PM"],
      },
    ],
    // TODO: Confirm Sunday availability for Rosa Manhattan (not listed on existing site)
    sundayNote: "Please call ahead to confirm Sunday hours before visiting.",
    mapQuery:
      "Dr Sawarias child n newborn clinic, office 1 1st floor, Rosa Manhattan, near Hiranandani Estate, Waghbil, Thane West, Thane, Maharashtra 400607",
    // TODO: Add verified Google Maps Place / Share URL for Rosa Manhattan clinic
    googleMapsUrl: undefined,
    googleMapsEmbedUrl:
      "https://maps.google.com/maps?q=Dr%20Sawarias%20child%20n%20newborn%20clinic,%20office%201%201st%20floor,%20new%20clinic,%20Rosa%20Manhattan,%20at,%20near%20hiranandani%20estate,%20Waghbil,%20Thane%20West,%20Thane,%20Maharashtra%20400607&t=m&z=15&ie=UTF8&output=embed",
    imageUrl: "/images/clinics/rosa-manhattan-waiting-lounge.jpg",
    imageAlt:
      "Waiting lounge inside Dr. Sawaria's Child & Newborn Clinic at Rosa Manhattan, Thane West",
    pendingVerification: [
      "Confirm Sunday consultation status for Rosa Manhattan.",
      "Confirm verified Google Maps Place / Share URL.",
      "Confirm clinic-specific phone/landline assignment.",
    ],
  },
  {
    id: "cosmos-regency",
    slug: "cosmos-regency-waghbil",
    label: "Waghbil Clinic, Cosmos Regency",
    // TODO: Confirm official clinic subtitle/display name for Cosmos Regency location
    name: "Dr. Sawaria's Clinic (Cosmos Regency)",
    isPrimary: false,
    address: {
      building: "Cosmos Regency",
      unit: "Shop 16",
      area: "Waghbil, Thane West",
      city: "Thane",
      state: "Maharashtra",
      // TODO: Confirm exact PIN code and street landmark for Cosmos Regency
      postalCode: undefined,
    },
    formattedAddress: "Cosmos Regency, Shop 16, Waghbil, Thane, Maharashtra",
    // TODO: Confirm whether +91 9321075099 and 022-46197032 are shared across both clinics or clinic-specific
    phone: SITE_CONFIG.contact.primaryPhone,
    landline: SITE_CONFIG.contact.secondaryPhone,
    whatsappNumber: SITE_CONFIG.contact.whatsappNumber,
    email: SITE_CONFIG.contact.email,
    timings: [
      {
        days: "Monday to Friday",
        sessions: ["10:00 AM to 1:30 PM", "6:00 PM to 8:30 PM"],
      },
      {
        days: "Saturday & Sunday",
        sessions: ["11:00 AM to 1:00 PM"],
      },
    ],
    sundayNote: "Sunday: 11:00 AM to 1:00 PM",
    mapQuery: "Cosmos Regency, Shop 16, Waghbil, Thane, Maharashtra",
    // TODO: Add verified Google Maps Place / Share URL and embed URL for Cosmos Regency
    googleMapsUrl: undefined,
    googleMapsEmbedUrl: undefined,
    pendingVerification: [
      "Confirm full street address, landmark, and PIN code for Cosmos Regency.",
      "Confirm verified Google Maps Place / Share URL.",
      "Confirm clinic-specific phone/landline assignment.",
      "Supply authentic clinic exterior/interior photos.",
    ],
  },
];

export function getClinicById(id: ClinicId): ClinicLocation {
  const clinic = CLINIC_LOCATIONS.find((item) => item.id === id);
  if (!clinic) {
    throw new Error(`Unknown clinic ID: ${id}`);
  }
  return clinic;
}
