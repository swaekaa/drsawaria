import { CLINIC_LOCATIONS } from "./clinics";
import { SITE_CONFIG } from "./config";
import type { FaqItem } from "./types";

const [rosaClinic, cosmosClinic] = CLINIC_LOCATIONS;

export const FAQS: readonly FaqItem[] = [
  {
    id: "book-appointment",
    question: "How can I request an appointment with Dr. Namish Sawaria?",
    answer: `You can submit an appointment inquiry for an in-clinic visit or an online consultation (by appointment) through our Contact page, send a message via WhatsApp on ${SITE_CONFIG.contact.primaryPhone}, or call your preferred clinic directly (${rosaClinic.phone} for Rosa Manhattan or ${cosmosClinic.phone} for Cosmos Regency). Submitting the online form initiates an inquiry and is confirmed once the clinic team responds.`,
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
      "At the Rosa Manhattan clinic (near Hiranandani Estate), Dr. Sawaria consults Monday to Saturday from 10:00 AM to 1:00 PM and 4:30 PM to 8:00 PM. At the Cosmos Regency clinic (Waghbil), consultations are held Monday to Friday from 1:00 PM to 2:00 PM and 8:00 PM to 9:00 PM, with Sunday consultations from 11:00 AM to 1:00 PM led by our Assistant Doctor. Please call ahead for additional weekend availability.",
    category: "timings",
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
    question: "How can I contact each clinic directly?",
    answer: `For Rosa Manhattan (near Hiranandani Estate), call ${rosaClinic.phone}. For Cosmos Regency (Waghbil), call ${cosmosClinic.phone}. You can also send a WhatsApp inquiry or submit our website appointment inquiry form for either location.`,
    category: "general",
  },
];
