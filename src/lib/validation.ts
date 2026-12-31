import { z } from "zod";

/**
 * Normalizes and validates Indian mobile/landline phone numbers for appointment inquiries.
 */
const indianPhoneRegex = /^(?:\+?91[\s-]?)?[6-9]\d{9}$|^022[\s-]?\d{8}$/;

export const appointmentInquirySchema = z.object({
  parentName: z
    .string()
    .trim()
    .min(2, "Please enter parent or guardian name (at least 2 characters).")
    .max(80, "Name must be 80 characters or fewer."),
  phone: z
    .string()
    .trim()
    .refine(
      (val) => indianPhoneRegex.test(val.replace(/\s+/g, "")),
      "Please enter a valid 10-digit Indian mobile number (e.g. 9321075099 or +91 9321075099)."
    ),
  childAge: z
    .string()
    .trim()
    .max(40, "Please keep child's age brief (e.g. 8 months or 4 years).")
    .optional(),
  preferredClinic: z.enum(["rosa-manhattan", "cosmos-regency"], {
    message: "Please select your preferred clinic location.",
  }),
  preferredDate: z
    .string()
    .trim()
    .min(1, "Please select a preferred date."),
  preferredTime: z
    .string()
    .trim()
    .min(1, "Please choose a preferred session time."),
  message: z
    .string()
    .trim()
    .max(400, "Please keep your note concise (under 400 characters; avoid sharing sensitive medical records).")
    .optional(),
});

export type AppointmentInquiryValues = z.infer<typeof appointmentInquirySchema>;

export const CLINIC_SESSION_SLOTS = {
  "rosa-manhattan": [
    "10:00 AM to 1:00 PM (Mon to Sat)",
    "4:30 PM to 8:00 PM (Mon to Sat)",
    "Online Consultation (By Appointment)",
    "Sunday (Call for Availability)",
  ],
  "cosmos-regency": [
    "1:00 PM to 2:00 PM (Mon to Fri)",
    "8:00 PM to 9:00 PM (Mon to Fri)",
    "11:00 AM to 1:00 PM (Sun, Asst. Dr.)",
    "Online Consultation (By Appointment)",
  ],
} as const;

export const PREFERRED_TIME_SLOTS = CLINIC_SESSION_SLOTS["rosa-manhattan"];
