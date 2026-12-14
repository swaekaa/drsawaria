import { ArrowRight, Calendar } from "lucide-react";
import { Badge } from "@/components/common/Badge";
import { Button } from "@/components/common/Button";
import { ClinicCard } from "@/components/common/ClinicCard";
import { Container } from "@/components/common/Container";
import { Reveal } from "@/components/common/Reveal";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import { CLINIC_LOCATIONS } from "@/lib/clinics";
import { DOCTOR_PROFILE } from "@/lib/doctor";

export default function Home() {
  return (
    <>
      <Section tone="ivory" spacing="default">
        <Container>
          <Reveal className="max-w-3xl space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="sage">{DOCTOR_PROFILE.experienceLabel}</Badge>
              <Badge tone="ivory">MBBS &bull; DCH &bull; DNB (KEM, Mumbai)</Badge>
            </div>

            <SectionHeading
              as="h1"
              size="hero"
              eyebrow="Design System & Core Layout"
              title="Healthy beginnings. Happier futures."
              description={`${DOCTOR_PROFILE.fullName}, ${DOCTOR_PROFILE.title} in Thane West. Phase 3 design tokens, typography, navigation, and clinic components are active and ready for full homepage assembly in Phase 4.`}
            />

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button
                href="/contact#appointment-inquiry"
                leftIcon={<Calendar className="h-4 w-4" aria-hidden="true" />}
              >
                Book an Appointment
              </Button>
              <Button
                href="/clinics"
                variant="secondary"
                rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              >
                Explore Our Clinics
              </Button>
            </div>
          </Reveal>
        </Container>
      </Section>

      <Section
        tone="white"
        spacing="default"
        bordered
        ariaLabelledBy="phase3-clinics-heading"
      >
        <Container className="space-y-10">
          <SectionHeading
            headingId="phase3-clinics-heading"
            eyebrow="Two Thane West Locations"
            title="Independent Clinic Cards"
            description="Both clinic locations are modeled and rendered independently from centralized configuration."
          />

          <div className="grid gap-6 md:grid-cols-2">
            {CLINIC_LOCATIONS.map((clinic, idx) => (
              <Reveal key={clinic.id} delay={idx * 0.08}>
                <ClinicCard clinic={clinic} />
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
