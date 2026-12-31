import { MessageCircle, Phone } from "lucide-react";
import { Suspense } from "react";
import { AppointmentForm } from "@/components/common/AppointmentForm";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { Button } from "@/components/common/Button";
import { ClinicCard } from "@/components/common/ClinicCard";
import { Container } from "@/components/common/Container";
import { JsonLd } from "@/components/common/JsonLd";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import { CLINIC_LOCATIONS } from "@/lib/clinics";
import { formatTelHref, formatWhatsAppHref, SITE_CONFIG } from "@/lib/config";
import { DOCTOR_PROFILE } from "@/lib/doctor";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Contact & Appointment Inquiry in Thane",
  description:
    "Request a pediatric consultation with Dr. Namish Sawaria in Thane West via WhatsApp, phone (+91 9321075099 / 022-46197032), or our appointment inquiry form.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <Section
        tone="ivory"
        spacing="default"
        className="bg-gradient-to-br from-background via-[#F5EFE9] to-surface-sage/50"
      >
        <Container className="space-y-8">
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "Contact" }]}
          />

          <SectionHeading
            as="h1"
            size="hero"
            eyebrow="Contact & Appointments"
            title="Get in touch with Dr. Sawaria's clinics."
            description="Reach us by phone, WhatsApp, or submit an appointment inquiry below for either our Rosa Manhattan (near Hiranandani Estate) or Cosmos Regency (Waghbil) clinic."
          />
        </Container>
      </Section>

      <Section
        id="appointment-inquiry"
        tone="white"
        spacing="default"
        bordered
      >
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="rounded-2xl border border-border bg-surface p-8 text-sm text-muted">
                    Loading appointment inquiry form...
                  </div>
                }
              >
                <AppointmentForm />
              </Suspense>
            </div>

            <aside className="space-y-6 lg:col-span-5">
              <div className="rounded-2xl border border-primary/15 bg-primary p-6 sm:p-8 text-white space-y-5">
                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-secondary">
                    Direct Contact
                  </p>
                  <h2 className="font-serif text-2xl text-white">
                    Call or message the clinic
                  </h2>
                  <p className="text-sm leading-relaxed text-white/80">
                    For same-day consultation queries or urgent assistance during
                    clinic hours, calling directly is the quickest option.
                  </p>
                </div>

                <div className="space-y-3 border-t border-white/15 pt-4 text-sm">
                  <a
                    href={formatTelHref(SITE_CONFIG.contact.primaryPhone)}
                    className="flex items-center gap-3 font-medium text-white hover:text-secondary transition-colors"
                  >
                    <Phone className="h-4 w-4 text-secondary" aria-hidden="true" />
                    <span>
                      {SITE_CONFIG.contact.primaryPhone} (Cosmos Clinic &amp; WhatsApp)
                    </span>
                  </a>
                  <a
                    href={formatTelHref(SITE_CONFIG.contact.secondaryPhone)}
                    className="flex items-center gap-3 text-white/90 hover:text-secondary transition-colors"
                  >
                    <Phone className="h-4 w-4 text-secondary" aria-hidden="true" />
                    <span>{SITE_CONFIG.contact.secondaryPhone} (Rosa Manhattan Clinic)</span>
                  </a>
                </div>

                <div className="pt-1">
                  <Button
                    href={formatWhatsAppHref(
                      SITE_CONFIG.contact.whatsappNumber,
                      "Hello, I would like to inquire about a pediatric consultation with Dr. Namish Sawaria."
                    )}
                    external
                    variant="accent"
                    size="sm"
                    fullWidth
                    leftIcon={<MessageCircle className="h-4 w-4" aria-hidden="true" />}
                  >
                    Chat on WhatsApp
                  </Button>
                </div>
              </div>

              <div className="rounded-2xl border border-border bg-background p-6 space-y-3 text-sm">
                <h3 className="font-serif text-xl text-foreground">
                  Emergency &amp; Night Care
                </h3>
                <p className="text-[13px] leading-relaxed text-muted">
                  Website inquiries and WhatsApp messages are for scheduling and
                  general clinic coordination. For urgent pediatric concerns or
                  night emergencies, please contact our affiliated Thane
                  hospitals directly:
                </p>
                <ul className="space-y-2 border-t border-border/70 pt-3 text-[13px]">
                  {DOCTOR_PROFILE.affiliations
                    .filter((aff) => aff.status === "current" && aff.emergencyPhone)
                    .map((aff) => (
                      <li
                        key={aff.organization}
                        className="flex flex-wrap items-center justify-between gap-2"
                      >
                        <span className="font-medium text-foreground">
                          {aff.organization}
                        </span>
                        <a
                          href={formatTelHref(aff.emergencyPhone!)}
                          className="font-semibold text-primary hover:underline underline-offset-4"
                        >
                          {aff.emergencyPhone}
                        </a>
                      </li>
                    ))}
                </ul>
              </div>
            </aside>
          </div>
        </Container>
      </Section>

      <Section tone="ivory" spacing="default" ariaLabelledBy="contact-clinics-heading">
        <Container className="space-y-10">
          <SectionHeading
            headingId="contact-clinics-heading"
            eyebrow="Both Thane West Clinics"
            title="Addresses, timings, and directions."
          />
          <div className="grid gap-6 md:grid-cols-2">
            {CLINIC_LOCATIONS.map((clinic) => (
              <ClinicCard key={clinic.id} clinic={clinic} />
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
