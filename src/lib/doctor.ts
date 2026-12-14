import type { DoctorProfile } from "./types";

/**
 * Verified doctor profile sourced from https://drsawaria.com (/ and /about).
 * Do not add unverified credentials, awards, or affiliations.
 */
export const DOCTOR_PROFILE: DoctorProfile = {
  // Note: Legacy logo filename used "nimesh_sawariya", while all published site copy uses "Dr. Namish Sawaria"
  fullName: "Dr. Namish Sawaria",
  title: "Senior Consultant Pediatrician",
  tagline:
    "25+ Years of Experience | Specialist in Neonatology, Pediatric Emergency & Respiratory Care",
  yearsOfExperience: 25,
  experienceLabel: "25+ Years of Experience",
  // TODO: Confirm whether "50,000+ Happy Patients" from existing site should be displayed on the new site
  patientsServedLabel: undefined,
  // TODO: Confirm if Medical Council Registration Number should be displayed
  medicalRegistrationNumber: undefined,
  qualifications: [
    {
      degree: "MBBS",
      fullName: "Bachelor of Medicine, Bachelor of Surgery",
      institution: "G.S. Medical College & KEM Hospital, Mumbai",
    },
    {
      degree: "DCH",
      fullName: "Diploma in Child Health",
      institution: "G.S. Medical College & KEM Hospital, Mumbai",
    },
    {
      degree: "DNB (Pediatrics)",
      fullName: "Diplomate of National Board in Pediatrics",
      institution: "G.S. Medical College & KEM Hospital, Mumbai",
    },
  ],
  coreSpecializations: [
    "Neonatology & Neonatal Intensive Care",
    "Pediatric Emergency Care",
    "Pediatric Respiratory Disorders",
  ],
  affiliations: [
    {
      role: "Consultant Pediatrician",
      organization: "L.H. Hiranandani Hospital",
      location: "Thane",
      status: "current",
    },
    {
      role: "Pediatrician (Community & Public Health)",
      organization: "Thane Municipal Corporation",
      location: "Thane",
      status: "past",
    },
  ],
  biography: [
    "Dr. Namish Sawaria is an experienced pediatrician based in Thane with over 25 years of dedicated clinical service caring for newborns, infants, toddlers, and children.",
    "He completed his MBBS, Diploma in Child Health (DCH), and Diplomate of National Board (DNB) in Pediatrics from G.S. Medical College & KEM Hospital, Mumbai.",
    "With focused training and hands-on experience in neonatology, neonatal intensive care, pediatric emergency care, and pediatric respiratory disorders, he provides thoughtful, timely care for both routine childhood visits and acute illnesses.",
    "Alongside his private practice in Thane West, Dr. Sawaria serves as a Consultant Pediatrician at L.H. Hiranandani Hospital, Thane, and previously contributed to public child health initiatives as a pediatrician with the Thane Municipal Corporation.",
  ],
  pendingVerification: [
    "Confirm whether to retain the 50,000+ patients treated metric from the legacy site.",
    "Confirm Medical Council Registration Number if it should be published.",
    "Supply authentic high-resolution photographs of Dr. Sawaria.",
  ],
};
