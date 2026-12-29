import type { SpecialityItem } from "./types";

/**
 * Pediatric specialities and clinical areas.
 * Only items marked verificationStatus: "verified" are grounded in https://drsawaria.com.
 * Unconfirmed items remain separated until verified by Dr. Sawaria.
 */
export const SPECIALITIES: readonly SpecialityItem[] = [
  {
    id: "newborn-care",
    slug: "newborn-care",
    title: "Newborn Care & Neonatology",
    shortDescription:
      "Dedicated evaluation and medical support for newborn illnesses, feeding concerns, and infant colic.",
    overview:
      "Drawing on specialized training in neonatology and neonatal intensive care, Dr. Sawaria provides attentive guidance for newborns and young infants, including evaluation of newborn illnesses and management of colic problems.",
    conditions: [
      "Newborn illness evaluation",
      "Neonatal health follow-up",
      "Treatment of colic problems",
    ],
    iconName: "baby",
    imageUrl: "/images/specialities/newborn-care.jpg",
    imageAlt: "Sleeping newborn baby resting comfortably wrapped in a soft white blanket",
    featuredOnHome: true,
    verificationStatus: "verified",
  },
  {
    id: "vaccination",
    slug: "vaccination",
    title: "Vaccination & Immunization",
    shortDescription:
      "Routine childhood and infant immunizations delivered in a calm, child-friendly clinic setting.",
    overview:
      "Timely vaccinations help protect infants and children against preventable illnesses. Consultations cover routine immunization schedules and parental guidance at both Thane clinics.",
    conditions: [
      "Infant & childhood vaccinations",
      "Immunization schedule guidance",
    ],
    iconName: "shield-check",
    imageUrl: "/images/specialities/vaccination.jpg",
    imageAlt: "Young smiling child receiving a small bandage on her arm during a clinic visit",
    featuredOnHome: true,
    verificationStatus: "verified",
  },
  {
    id: "respiratory-allergies",
    slug: "respiratory-allergies",
    title: "Respiratory & Allergy Care",
    shortDescription:
      "Focused diagnosis and management for pediatric respiratory disorders, allergic rhinitis, and childhood asthma.",
    overview:
      "With specialization in pediatric respiratory disorders, Dr. Sawaria evaluates recurring coughs, breathing concerns, allergic rhinitis, and allergic childhood asthma with clear communication for parents.",
    conditions: [
      "Allergic childhood asthma",
      "Allergic rhinitis",
      "Pediatric respiratory disorders",
    ],
    iconName: "wind",
    imageUrl: "/images/specialities/respiratory-allergies.jpg",
    imageAlt: "Clinician listening carefully to a child's lungs using a stethoscope",
    featuredOnHome: true,
    verificationStatus: "verified",
  },
  {
    id: "childhood-infections",
    slug: "childhood-infections",
    title: "Childhood Fevers & Infections",
    shortDescription:
      "Efficient, experienced pediatric care for all childhood fevers including dengue, malaria, typhoid, viral fevers, and pneumonia.",
    overview:
      "Backed by over 25 years of clinical experience, Dr. Sawaria is highly experienced in evaluating and managing all types of childhood fevers and acute infections, including dengue, malaria, typhoid, seasonal viral fevers, pneumonia, and hand, foot, and mouth disease, supporting prompt diagnosis and safe recovery.",
    conditions: [
      "Dengue fever",
      "Malaria",
      "Typhoid fever",
      "Viral & seasonal fevers",
      "Pneumonia",
      "Hand, foot, and mouth disease",
    ],
    iconName: "thermometer",
    imageUrl: "/images/specialities/childhood-infections.jpg",
    imageAlt: "Mother gently checking a resting child's temperature with a digital thermometer",
    featuredOnHome: true,
    verificationStatus: "verified",
  },
  {
    id: "general-pediatrics-emergency",
    slug: "general-pediatrics",
    title: "General Pediatrics & Acute Care",
    shortDescription:
      "Comprehensive allopathic pediatric consultations and urgent clinical assessment backed by 25+ years of experience.",
    overview:
      "From everyday childhood health questions to acute pediatric concerns requiring rapid evaluation, Dr. Sawaria combines over 25 years of experience with specialized training in pediatric emergency care.",
    conditions: [
      "General pediatric consultations",
      "Allopathy treatment",
      "Acute pediatric evaluation & emergency care expertise",
    ],
    iconName: "stethoscope",
    imageUrl: "/images/specialities/general-pediatrics.jpg",
    imageAlt: "Pediatrician conducting a calm stethoscope checkup with a young girl",
    featuredOnHome: true,
    verificationStatus: "verified",
  },
  // TODO: Confirm with Dr. Sawaria whether the following services should be added before publishing them on the site
  {
    id: "growth-development",
    slug: "growth-development",
    title: "Growth & Development Monitoring",
    shortDescription:
      "Milestone tracking and regular pediatric growth assessments.",
    overview: "Pending confirmation of dedicated service scope.",
    conditions: [],
    iconName: "ruler",
    featuredOnHome: false,
    verificationStatus: "pending-confirmation",
  },
  {
    id: "nutritional-guidance",
    slug: "nutritional-guidance",
    title: "Nutritional Guidance",
    shortDescription:
      "Age-appropriate pediatric nutrition guidance for infants and growing children.",
    overview: "Pending confirmation of dedicated service scope.",
    conditions: [],
    iconName: "apple",
    featuredOnHome: false,
    verificationStatus: "pending-confirmation",
  },
  {
    id: "adolescent-healthcare",
    slug: "adolescent-healthcare",
    title: "Adolescent Healthcare",
    shortDescription:
      "Supportive medical consultations tailored for older children and adolescents.",
    overview: "Pending confirmation of dedicated service scope.",
    conditions: [],
    iconName: "heart-pulse",
    featuredOnHome: false,
    verificationStatus: "pending-confirmation",
  },
];

export function getVerifiedSpecialities(): readonly SpecialityItem[] {
  return SPECIALITIES.filter(
    (item) => item.verificationStatus === "verified"
  );
}

export function getSpecialityBySlug(slug: string): SpecialityItem | undefined {
  return getVerifiedSpecialities().find((item) => item.slug === slug);
}
