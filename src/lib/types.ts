export type ClinicId = "rosa-manhattan" | "cosmos-regency";

export interface ClinicTimingSlot {
  days: string;
  sessions: readonly string[];
}

export interface ClinicAddress {
  building: string;
  unit: string;
  landmark?: string;
  area: string;
  city: string;
  state: string;
  postalCode?: string;
}

export interface ClinicPhoto {
  src: string;
  alt: string;
  title: string;
  objectPositionClass?: string;
}

export interface ClinicLocation {
  id: ClinicId;
  slug: string;
  label: string;
  name: string;
  isPrimary: boolean;
  address: ClinicAddress;
  formattedAddress: string;
  phone?: string;
  landline?: string;
  whatsappNumber?: string;
  email?: string;
  timings: readonly ClinicTimingSlot[];
  sundayNote: string;
  mapQuery: string;
  googleMapsUrl?: string;
  googleMapsEmbedUrl?: string;
  imageUrl?: string;
  imageAlt?: string;
  gallery?: readonly ClinicPhoto[];
  pendingVerification: readonly string[];
}

export interface DoctorQualification {
  degree: string;
  fullName: string;
  institution: string;
}

export interface DoctorAffiliation {
  role: string;
  organization: string;
  location: string;
  status: "current" | "past";
  schedule?: string;
  emergencyPhone?: string;
  address?: string;
  imageUrl?: string;
  imageAlt?: string;
}

export interface DoctorAward {
  title: string;
  year?: string;
  detail?: string;
}

export interface DoctorCommunityWork {
  organization: string;
  role: string;
  description: string;
}

export interface DoctorProfile {
  fullName: string;
  title: string;
  tagline: string;
  yearsOfExperience: number;
  experienceLabel: string;
  patientsServedLabel?: string;
  medicalRegistrationNumber?: string;
  qualifications: readonly DoctorQualification[];
  coreSpecializations: readonly string[];
  affiliations: readonly DoctorAffiliation[];
  awards?: readonly DoctorAward[];
  communityWork?: DoctorCommunityWork;
  biography: readonly string[];
  pendingVerification: readonly string[];
}

export type SpecialityVerificationStatus = "verified" | "pending-confirmation";

export type SpecialityIconName =
  | "baby"
  | "shield-check"
  | "wind"
  | "thermometer"
  | "stethoscope"
  | "heart-pulse"
  | "ruler"
  | "apple";

export interface SpecialityItem {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  overview: string;
  conditions: readonly string[];
  iconName: SpecialityIconName;
  imageUrl?: string;
  imageAlt?: string;
  featuredOnHome: boolean;
  verificationStatus: SpecialityVerificationStatus;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: "appointments" | "clinics" | "timings" | "general";
  needsConfirmation?: boolean;
}

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface SiteConfig {
  domain: string;
  siteUrl: string;
  brandName: string;
  shortBrandName: string;
  tagline: string;
  description: string;
  contact: {
    primaryPhone: string;
    secondaryPhone: string;
    whatsappNumber: string;
    email?: string;
  };
  social: {
    instagram?: string;
    facebook?: string;
    linkedin?: string;
    googleBusiness?: string;
  };
  navigation: readonly NavLinkItem[];
  legal: {
    copyrightHolder: string;
  };
}
