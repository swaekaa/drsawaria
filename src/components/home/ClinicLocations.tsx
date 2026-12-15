import { ArrowRight } from "lucide-react";
import { Button } from "@/components/common/Button";
import { ClinicCard } from "@/components/common/ClinicCard";
import { Container } from "@/components/common/Container";
import { Reveal } from "@/components/common/Reveal";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import { CLINIC_LOCATIONS } from "@/lib/clinics";

/**
 * Prominent two-location section presenting Rosa Manhattan and Cosmos Regency clinics equally.
 */
export function ClinicLocations() {
  return (
    <Section
      id="clinics"
      tone="ivory"
      spacing="default"
      ariaLabelledBy="clinic-locations-heading"
    >
      <Container className="space-y-12">
        <Reveal>
          <SectionHeading
            headingId="clinic-locations-heading"
            eyebrow="Two Thane West Locations"
            title="Visit either of our independent clinics."
            description="Both clinics are led by Dr. Namish Sawaria, with dedicated consultation timings near Hiranandani Estate and in Waghbil."
            action={
              <Button
                href="/clinics"
                variant="secondary"
                rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              >
                View Clinic Guide
              </Button>
            }
          />
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2">
          {CLINIC_LOCATIONS.map((clinic, idx) => (
            <Reveal key={clinic.id} delay={idx * 0.12}>
              <ClinicCard clinic={clinic} />
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
