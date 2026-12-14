export interface PatientTestimonial {
  id: string;
  author: string;
  quote: string;
  source?: string;
  permissionConfirmed: boolean;
}

/**
 * Testimonials extracted from https://drsawaria.com homepage.
 * TODO: Confirm patient permission and original review source (e.g., Google Reviews)
 * before setting permissionConfirmed to true for public display.
 */
export const PATIENT_TESTIMONIALS: readonly PatientTestimonial[] = [
  {
    id: "avik-adhikary",
    author: "Avik Adhikary",
    quote:
      "Dr. Sawaria is a very good child specialist and a very nice human being. We are extremely satisfied always after visiting Dr. Sawaria. His new chamber is also very nice and spacious.",
    permissionConfirmed: false,
  },
  {
    id: "nidhi-tiwari",
    author: "Nidhi Tiwari",
    quote:
      "Dr. Sawaria is down to earth and extremely polite person. He always remembers the history while doing treatment. Always asks about your kids' growth and provides best medications and suggestions if required.",
    permissionConfirmed: false,
  },
  {
    id: "ketan-ingle",
    author: "Ketan Ingle",
    quote:
      "Dr. Namish Sawaria Sir is a very experienced and well known Pediatrician in Thane, clinic is very neat and clean.",
    permissionConfirmed: false,
  },
  {
    id: "gaurav-agrawal",
    author: "Gaurav Agrawal",
    quote:
      "I am consulting Dr. Sawaria since 6 years for my daughter. He is very kind and his treatment works well. He never scares and takes care of kids well.",
    permissionConfirmed: false,
  },
];

export function getApprovedTestimonials(): readonly PatientTestimonial[] {
  return PATIENT_TESTIMONIALS.filter((item) => item.permissionConfirmed);
}
