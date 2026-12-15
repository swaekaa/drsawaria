import { ArrowRight } from "lucide-react";
import { Button } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { ImageSlot } from "@/components/common/ImageSlot";
import { Reveal } from "@/components/common/Reveal";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";

/**
 * Editorial philosophy section introducing Dr. Sawaria's approach to pediatric care.
 */
export function Introduction() {
  return (
    <Section tone="ivory" spacing="default" ariaLabelledBy="care-philosophy-heading">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <ImageSlot
              src="/images/clinics/rosa-manhattan-waiting-lounge.jpg"
              aspectRatio="landscape"
              imageClassName="scale-[1.08] origin-center group-hover:scale-[1.12]"
              caption="Rosa Manhattan Clinic — Waiting Lounge"
              alt="Warm pediatric clinic waiting lounge with cushioned seating and child-friendly wall art at Rosa Manhattan"
              placeholderTitle="Warm, Child-Friendly Clinics"
              placeholderHint="Clinic waiting lounge"
            />
          </Reveal>

          <Reveal delay={0.08} className="space-y-6 lg:col-span-7">
            <SectionHeading
              headingId="care-philosophy-heading"
              eyebrow="Care Philosophy"
              title="Care that grows with your child."
              description="Every stage from the newborn weeks to school years brings new questions for parents. Thoughtful pediatric care means unhurried listening, clear explanations, and clinical decisions grounded in decades of hands-on experience."
            />

            <p className="text-base leading-relaxed text-muted">
              At Dr. Sawaria&apos;s clinics in Thane West, families find calm,
              consistent medical guidance for routine immunizations, newborn
              health checks, respiratory concerns, and seasonal childhood
              illnesses — led personally by Dr. Namish Sawaria.
            </p>

            <div className="pt-1">
              <Button
                href="/about"
                variant="outline"
                rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              >
                About Dr. Sawaria
              </Button>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
