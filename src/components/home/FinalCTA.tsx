import { Calendar, Phone } from "lucide-react";
import { Button } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { Reveal } from "@/components/common/Reveal";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import { formatTelHref, SITE_CONFIG } from "@/lib/config";

/**
 * Editorial closing call-to-action guiding families to submit an appointment inquiry or call.
 */
export function FinalCTA() {
  return (
    <Section
      tone="warm"
      spacing="default"
      bordered
      ariaLabelledBy="final-cta-heading"
    >
      <Container>
        <Reveal direction="scale" className="mx-auto max-w-3xl space-y-7 text-center">
          <SectionHeading
            headingId="final-cta-heading"
            eyebrow="Appointments & Inquiries"
            title="Your child's health deserves thoughtful care."
            description="Request a consultation at either our Rosa Manhattan (near Hiranandani Estate) or Cosmos Regency (Waghbil) clinic in Thane West."
            align="center"
          />

          <div className="flex flex-col gap-3.5 pt-1 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center">
            <Button
              href="/contact#appointment-inquiry"
              variant="primary"
              size="lg"
              className="w-full sm:w-auto"
              leftIcon={<Calendar className="h-4 w-4" aria-hidden="true" />}
            >
              Book an Appointment
            </Button>
            <Button
              href="/contact"
              variant="accent"
              size="lg"
              className="w-full sm:w-auto"
            >
              Contact the Clinic
            </Button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1.5 text-sm leading-relaxed text-muted">
            <span className="inline-flex items-center gap-1.5">
              <Phone className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
              <span>Prefer to speak directly? Call</span>
            </span>
            <span className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
              <a
                href={formatTelHref(SITE_CONFIG.contact.primaryPhone)}
                className="font-medium text-primary underline decoration-accent underline-offset-4 transition-colors hover:text-accent-deep"
              >
                {SITE_CONFIG.contact.primaryPhone}
              </a>
              <span>or</span>
              <a
                href={formatTelHref(SITE_CONFIG.contact.secondaryPhone)}
                className="font-medium text-primary underline decoration-accent underline-offset-4 transition-colors hover:text-accent-deep"
              >
                {SITE_CONFIG.contact.secondaryPhone}
              </a>
            </span>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
