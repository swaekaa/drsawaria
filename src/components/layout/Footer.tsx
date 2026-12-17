import { MapPin, MessageCircle, Phone, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/common/Container";
import { CLINIC_LOCATIONS } from "@/lib/clinics";
import { formatTelHref, formatWhatsAppHref, SITE_CONFIG } from "@/lib/config";
import { DOCTOR_PROFILE } from "@/lib/doctor";
import { getVerifiedSpecialities } from "@/lib/specialities";
import { GOOGLE_REVIEWS_SUMMARY } from "@/lib/testimonials";

const COPYRIGHT_YEAR = 2026;

/**
 * Editorial site footer presenting brand identity, navigation, verified specialities,
 * both independent clinic locations, Google rating link, and medical disclaimer.
 */
export function Footer() {
  const specialities = getVerifiedSpecialities();
  const googleReviewsUrl = SITE_CONFIG.social.googleBusiness;

  return (
    <footer className="border-t border-primary/15 bg-primary text-white">
      <Container className="py-12 sm:py-14 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand & Contact */}
          <div className="space-y-5 lg:col-span-4">
            <div className="flex items-center gap-3.5">
              <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full border border-white/20 bg-white">
                <Image
                  src="/images/brand/dr-sawaria-logo.png"
                  alt="Dr. Sawaria Clinic logo"
                  width={48}
                  height={48}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="space-y-1">
                <p className="font-serif text-2xl leading-tight text-white">
                  {SITE_CONFIG.brandName}
                </p>
                <p className="text-xs font-medium uppercase tracking-[0.12em] text-secondary">
                  {DOCTOR_PROFILE.fullName} &bull; MBBS, DCH, DNB
                </p>
              </div>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-white/85">
              {SITE_CONFIG.description}
            </p>

            <div className="space-y-2.5 pt-1 text-sm">
              <div className="flex items-center gap-2.5">
                <Phone
                  className="h-4 w-4 shrink-0 text-secondary"
                  aria-hidden="true"
                />
                <div className="flex flex-wrap items-center gap-x-2">
                  <a
                    href={formatTelHref(SITE_CONFIG.contact.primaryPhone)}
                    className="text-white hover:text-secondary transition-colors"
                  >
                    {SITE_CONFIG.contact.primaryPhone}
                  </a>
                  <span className="text-white/40" aria-hidden="true">
                    /
                  </span>
                  <a
                    href={formatTelHref(SITE_CONFIG.contact.secondaryPhone)}
                    className="text-white/90 hover:text-secondary transition-colors"
                  >
                    {SITE_CONFIG.contact.secondaryPhone}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <MessageCircle
                  className="h-4 w-4 shrink-0 text-secondary"
                  aria-hidden="true"
                />
                <a
                  href={formatWhatsAppHref(
                    SITE_CONFIG.contact.whatsappNumber,
                    "Hello, I would like to inquire about a pediatric consultation with Dr. Namish Sawaria."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/90 hover:text-secondary transition-colors"
                >
                  WhatsApp Appointment Inquiry
                </a>
              </div>

              {googleReviewsUrl ? (
                <div className="flex items-center gap-2.5 pt-0.5">
                  <Star
                    className="h-4 w-4 shrink-0 fill-accent text-accent"
                    aria-hidden="true"
                  />
                  <a
                    href={googleReviewsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-white/90 hover:text-secondary transition-colors"
                  >
                    {GOOGLE_REVIEWS_SUMMARY.rating} / 5 on Google (
                    {GOOGLE_REVIEWS_SUMMARY.reviewCount} reviews)
                  </a>
                </div>
              ) : null}
            </div>
          </div>

          {/* Navigation */}
          <div className="space-y-4 lg:col-span-2">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-secondary">
              Navigation
            </h2>
            <ul className="space-y-2.5 text-sm">
              {SITE_CONFIG.navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-white/85 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Verified Specialities */}
          <div className="space-y-4 lg:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-secondary">
              Specialities
            </h2>
            <ul className="space-y-2.5 text-sm">
              {specialities.map((speciality) => (
                <li key={speciality.id}>
                  <Link
                    href={`/specialities/${speciality.slug}`}
                    className="text-white/85 hover:text-white transition-colors"
                  >
                    {speciality.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Two Independent Clinic Locations */}
          <div className="space-y-4 lg:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-secondary">
              Clinic Locations
            </h2>
            <div className="space-y-4 text-sm">
              {CLINIC_LOCATIONS.map((clinic) => (
                <div key={clinic.id} className="space-y-1">
                  <p className="flex items-center gap-1.5 font-medium text-white">
                    <MapPin
                      className="h-3.5 w-3.5 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <span>{clinic.address.building}</span>
                  </p>
                  <p className="pl-5 text-sm leading-relaxed text-white/80">
                    {clinic.formattedAddress}
                  </p>
                  <p className="pl-5 text-sm text-secondary">
                    {clinic.timings[0]?.days}:{" "}
                    {clinic.timings[0]?.sessions.join(" & ")}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Legal & Medical Disclaimer */}
        <div className="mt-10 space-y-4 border-t border-white/15 pt-8 text-sm text-white/80">
          <p className="leading-relaxed">
            <strong className="font-medium text-white">
              Medical Disclaimer:
            </strong>{" "}
            Content on {SITE_CONFIG.domain} is provided for general
            informational purposes and does not constitute personalized medical
            advice or establish a doctor-patient relationship. For urgent
            pediatric concerns, seek immediate in-person medical evaluation.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p>
              &copy; {COPYRIGHT_YEAR} {SITE_CONFIG.legal.copyrightHolder}. All
              rights reserved.
            </p>
            <div className="flex items-center gap-5">
              <Link
                href="/privacy-policy"
                className="hover:text-white transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/contact"
                className="hover:text-white transition-colors"
              >
                Appointment Inquiry
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
