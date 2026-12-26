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
      role: "Visiting Consultant Paediatrician",
      organization: "L.H. Hiranandani Hospital",
      location: "Thane",
      status: "current",
      schedule: "Monday to Saturday, 5:00 PM (by appointment)",
    },
    {
      role: "Visiting Consultant Paediatrician",
      organization: "KIMS Hospital",
      location: "Thane",
      status: "current",
      schedule: "Tuesday & Friday, 4:00 PM to 6:00 PM",
    },
    {
      role: "Pediatrician (Community & Public Health)",
      organization: "Thane Municipal Corporation",
      location: "Thane",
      status: "past",
    },
  ],
  awards: [
    {
      title: "Asia GCC Conference & Awards: Most Influential Healthcare Leader Award (Paediatrician & Newborn Specialist)",
      year: "2026",
      detail: "Recognized on 28 November 2026 for excellence and leadership in paediatrics and newborn care.",
    },
    {
      title: "Golden Aim Award for Excellence in Paediatrics",
      year: "2022",
      detail: "Awarded for clinical excellence and dedication in child and newborn healthcare.",
    },
    {
      title: "Best Sports Chairman & Secretary, Thane Paediatric Association",
      detail: "Honoured by fellow paediatricians for leadership and service to the Thane Paediatric Association.",
    },
  ],
  communityWork: {
    organization: "Jan Seva Se Man Seva Charitable Trust",
    role: "Founder",
    description:
      "Through the Jan Seva Se Man Seva Charitable Trust, Dr. Sawaria organizes regular free health checkup camps and distributes essential medicines to underprivileged children in underserved neighbourhoods across Thane.",
  },
  biography: [
    "Dr. Namish Sawaria is an experienced pediatrician based in Thane with over 25 years of dedicated clinical service caring for newborns, infants, toddlers, and children.",
    "He completed his MBBS, Diploma in Child Health (DCH), and Diplomate of National Board (DNB) in Pediatrics from G.S. Medical College & KEM Hospital, Mumbai.",
    "With focused training and hands-on experience in neonatology, neonatal intensive care, pediatric emergency care, and pediatric respiratory disorders, he provides thoughtful, timely care for both routine childhood visits and acute illnesses.",
    "Alongside his two private clinics in Thane West, Dr. Sawaria serves as a Visiting Consultant Paediatrician at L.H. Hiranandani Hospital and KIMS Hospital in Thane, and previously served as a pediatrician with the Thane Municipal Corporation.",
    "Outside clinical practice, he is the founder of Jan Seva Se Man Seva Charitable Trust, conducting regular free paediatric checkup camps and medicine distribution drives for children in underserved communities.",
  ],
  pendingVerification: [
    "Confirm whether to retain the 50,000+ patients treated metric from the legacy site.",
    "Confirm Medical Council Registration Number if it should be published.",
    "Supply authentic high-resolution photographs of Dr. Sawaria.",
  ],
};
