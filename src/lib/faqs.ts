import { CLINIC_LOCATIONS } from "./clinics";
import { SITE_CONFIG } from "./config";
import type { FaqItem } from "./types";

const [rosaClinic, cosmosClinic] = CLINIC_LOCATIONS;

export const FAQS: readonly FaqItem[] = [
  {
    id: "book-appointment",
    question: "How can I request an appointment with Dr. Namish Sawaria?",
    answer: `You can submit an appointment inquiry through our Contact page, send a message via WhatsApp, or call ${SITE_CONFIG.contact.primaryPhone} / ${SITE_CONFIG.contact.secondaryPhone}. Submitting the online form initiates an inquiry and is confirmed once the clinic team responds.`,
    category: "appointments",
  },
  {
    id: "clinic-locations",
    question: "Where are Dr. Sawaria's clinics located in Thane?",
    answer: `Dr. Sawaria consults at two independent locations in Thane West: (1) ${rosaClinic.formattedAddress}, and (2) ${cosmosClinic.formattedAddress}.`,
    category: "clinics",
  },
  {
    id: "clinic-timings",
    question: "What are the consultation timings at each clinic?",
    answer:
      "Rosa Manhattan (near Hiranandani Estate): Mon–Fri 9:00 AM–12:30 PM & 4:00 PM–7:30 PM; Sat 9:00 AM–1:30 PM & 4:00 PM–8:00 PM. Cosmos Regency (Waghbil): Mon–Fri 10:00 AM–1:30 PM & 6:00 PM–8:30 PM; Sat & Sun 11:00 AM–1:00 PM.",
    category: "timings",
    // TODO: Update Rosa Manhattan Sunday status once confirmed
    needsConfirmation: true,
  },
  {
    id: "which-clinic",
    question: "Which clinic should we visit?",
    answer:
      "Both clinics are led by Dr. Namish Sawaria. Families near Hiranandani Estate often prefer the Rosa Manhattan (1st Floor, Office 1) clinic, while families in Waghbil may choose either Rosa Manhattan or Cosmos Regency (Shop 16) depending on preferred consultation hours.",
    category: "clinics",
  },
  {
    id: "contact-clinic",
    question: "How can I contact the clinic directly?",
    answer: `You can reach the practice by telephone at ${SITE_CONFIG.contact.primaryPhone} or ${SITE_CONFIG.contact.secondaryPhone}, or send an inquiry via WhatsApp or our website inquiry form.`,
    category: "general",
  },
];
