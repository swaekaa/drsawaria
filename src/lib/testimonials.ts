export interface PatientTestimonial {
  id: string;
  author: string;
  quote: string;
  rating: number;
  source: string;
  avatarUrl: string;
  permissionConfirmed: boolean;
}

/**
 * Verified summary from Dr. Namish Sawaria's Google Business Profile listing.
 */
export const GOOGLE_REVIEWS_SUMMARY = {
  rating: "4.8",
  reviewCount: 44,
  platform: "Google Reviews",
} as const;

/**
 * Verbatim 5-star parent reviews from Dr. Namish Sawaria's Google listing.
 */
export const PATIENT_TESTIMONIALS: readonly PatientTestimonial[] = [
  {
    id: "rohan-mishra",
    author: "Rohan Mishra",
    quote:
      "Had a wonderful experience consulting Dr. Namish Sawaria. He is very approachable, thorough in his assessment, and takes the time to answer all questions without rushing. Very satisfied with the care and guidance provided. Strongly recommend him to anyone looking for a reliable and trustworthy doctor",
    rating: 5,
    source: "Google Review",
    avatarUrl: "/images/reviews/rohan-mishra.jpg",
    permissionConfirmed: true,
  },
  {
    id: "rajesh-yennam",
    author: "Rajesh Yennam",
    quote:
      "Dr nimish Sir's treatment is superb. His expertise in diagnosis is excellent. Valued to consult the doctor.",
    rating: 5,
    source: "Google Review",
    avatarUrl: "/images/reviews/rajesh-yennam.jpg",
    permissionConfirmed: true,
  },
  {
    id: "nidhi-tiwari",
    author: "Nidhi Tiwari",
    quote:
      "Dr Sawaria is down to earth and extremely polite person. He always remember the history while doing treatment. Always ask about your kids growth and provide you best medications and suggestions if requires. God bless you Sir.",
    rating: 5,
    source: "Google Review",
    avatarUrl: "/images/reviews/nidhi-tiwari.png",
    permissionConfirmed: true,
  },
  {
    id: "avik-adhikary",
    author: "Avik Adhikary",
    quote:
      "Dr. Sawaria is a very good child specialist and a very nice human being. We are extremely satisfied always after visiting Dr. Sawaria. His new chember is also very nice and specias.",
    rating: 5,
    source: "Google Review",
    avatarUrl: "/images/reviews/avik-adhikary.png",
    permissionConfirmed: true,
  },
];

export function getApprovedTestimonials(): readonly PatientTestimonial[] {
  return PATIENT_TESTIMONIALS.filter((item) => item.permissionConfirmed);
}
