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
    phone: SITE_CONFIG.contact.secondaryPhone,
    whatsappNumber: SITE_CONFIG.contact.whatsappNumber,
    email: SITE_CONFIG.contact.email,
    timings: [
      {
        days: "Monday to Saturday",
        sessions: ["10:00 AM to 1:00 PM", "4:30 PM to 8:00 PM"],
      },
    ],
    // TODO: Confirm Sunday availability for Rosa Manhattan
    sundayNote: "Please call 022-46197032 ahead for Sunday availability.",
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
      unit: "Shop 16, Block-1",
      landmark: "Waghbil Rd, Kavesar",
      area: "Waghbil, Thane West",
      city: "Thane",
      state: "Maharashtra",
      postalCode: "400615",
    },
    formattedAddress:
      "Shop 16, Block-1, Cosmos Regency, Waghbil Rd, Kavesar, Thane West, Thane, Maharashtra 400615",
    phone: SITE_CONFIG.contact.primaryPhone,
    whatsappNumber: SITE_CONFIG.contact.whatsappNumber,
    email: SITE_CONFIG.contact.email,
    timings: [
      {
        days: "Monday to Friday",
        sessions: ["1:00 PM to 2:00 PM", "8:00 PM to 9:00 PM"],
      },
    ],
    sundayNote: "Please call +91 9321075099 ahead for weekend timings.",
    mapQuery:
      "BLOCK-1, COSMOS REGENCY, Waghbil Rd, Kavesar, Thane West, Thane, Maharashtra 400615",
    // TODO: Add verified Google Maps Place / Share URL and embed URL once listed on Google Maps
    googleMapsUrl: undefined,
    googleMapsEmbedUrl: undefined,
    pendingVerification: [
      "Confirm verified Google Maps Place / Share URL once Cosmos Regency clinic is listed on Google Maps.",
      "Confirm weekend consultation hours for Cosmos Regency.",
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
