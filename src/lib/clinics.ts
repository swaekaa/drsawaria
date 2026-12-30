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
    gallery: [
      {
        src: "/images/clinics/rosa-manhattan-waiting-lounge.jpg",
        title: "Waiting Lounge",
        alt: "Waiting lounge with cushioned bench and child-friendly mural at Rosa Manhattan clinic",
        objectPositionClass: "object-center",
      },
      {
        src: "/images/clinics/rosa-manhattan-reception.jpg",
        title: "Reception & Credentials",
        alt: "Reception desk and framed medical degree certificates at Rosa Manhattan clinic",
        objectPositionClass: "object-[48%_48%]",
      },
      {
        src: "/images/clinics/rosa-manhattan-exam-room.jpg",
        title: "Pediatric Examination Area",
        alt: "Pediatric examination room with cushioned examination bed and panda wall art",
        objectPositionClass: "object-[45%_55%]",
      },
      {
        src: "/images/clinics/rosa-manhattan-consultation-room.jpg",
        title: "Consultation Room",
        alt: "Dr. Sawaria's consultation desk and child height chart inside Rosa Manhattan clinic",
        objectPositionClass: "object-[52%_52%]",
      },
    ],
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
      "Dr Sawarias child n newborn clinic, shop 16, Cosmos Regency, Ghodbunder Rd, Kavesar, Thane West, Thane, Maharashtra 400607",
    googleMapsUrl:
      "https://www.google.com/maps/dir//Dr+Sawarias+child+n+newborn+clinic,+shop+16,+shopping,+Cosmos+Regency,+VIJAY+NAGRI,+Ghodbunder+Rd,+Kavesar,+Thane+West,+Thane,+Maharashtra+400607/@19.2564454,72.9734942,17z/data=!4m8!4m7!1m0!1m5!1m1!1s0x3be7bb39e4075285:0x62613a09503de693!2m2!1d72.9734942!2d19.2564454",
    googleMapsEmbedUrl:
      "https://maps.google.com/maps?q=Dr+Sawarias+child+n+newborn+clinic,+shop+16,+Cosmos+Regency,+Ghodbunder+Rd,+Kavesar,+Thane+West,+Maharashtra&ll=19.2564454,72.9734942&t=m&z=16&ie=UTF8&output=embed",
    imageUrl: "/images/clinics/cosmos-regency-exterior.jpg",
    imageAlt:
      "Exterior storefront of Dr. Sawaria's Child & Newborn Clinic at Cosmos Regency, Thane West",
    gallery: [
      {
        src: "/images/clinics/cosmos-regency-exterior.jpg",
        title: "Clinic Exterior & Signboard",
        alt: "Illuminated exterior signboard and entrance of Dr. Sawaria's Child & Newborn Clinic at Cosmos Regency",
        objectPositionClass: "object-[50%_34%]",
      },
      {
        src: "/images/clinics/cosmos-regency-reception.jpg",
        title: "Reception Desk & Waiting Area",
        alt: "Reception counter and glass partition inside Dr. Sawaria's Cosmos Regency clinic",
        objectPositionClass: "object-[50%_50%]",
      },
      {
        src: "/images/clinics/cosmos-regency-consultation.jpg",
        title: "Consultation Room",
        alt: "Dr. Sawaria's consultation desk, stethoscope, and awards inside the Cosmos Regency clinic",
        objectPositionClass: "object-[50%_55%]",
      },
      {
        src: "/images/clinics/cosmos-regency-exam-room.jpg",
        title: "Pediatric Examination Area",
        alt: "Pediatric examination bed inside Dr. Sawaria's Cosmos Regency clinic",
        objectPositionClass: "object-[50%_68%]",
      },
    ],
    pendingVerification: [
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
