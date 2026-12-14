import { CheckCircle2 } from "lucide-react";
import { Container } from "@/components/common/Container";
import { Reveal } from "@/components/common/Reveal";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";

const PRACTICE_PILLARS = [
  {
    number: "01",
    title: "Child-Centered Calm",
    description:
      "Every consultation is paced gently so infants, toddlers, and children feel safe and comfortable during examinations.",
  },
  {
    number: "02",
    title: "Clear Communication with Parents",
    description:
      "Symptoms, treatment plans, and follow-up expectations are explained in plain language so parents feel confident at home.",
  },
  {
    number: "03",
    title: "25+ Years of Clinical Judgment",
    description:
      "Trained at KEM Hospital, Mumbai, with experience spanning newborn care, pediatric emergencies, and hospital consultancy.",
  },
  {
    number: "04",
    title: "Two Accessible Thane West Clinics",
    description:
      "Consistent care available at both Rosa Manhattan (near Hiranandani Estate) and Cosmos Regency (Waghbil) with dedicated consultation hours.",
  },
] as const;

/**
 * Values section communicating Dr. Sawaria's clinical approach without unsupported claims.
 */
export function WhyChooseUs() {
  return (
    <Section tone="warm" spacing="default" ariaLabelledBy="why-choose-heading">
      <Container className="space-y-12">
        <SectionHeading
          headingId="why-choose-heading"
          eyebrow="Our Approach"
          title="Why families choose Dr. Sawaria"
          description="Grounded medical expertise paired with patience, attentive listening, and continuity across every visit."
        />

        <div className="grid gap-6 sm:grid-cols-2">
          {PRACTICE_PILLARS.map((pillar, idx) => (
            <Reveal key={pillar.number} delay={idx * 0.06}>
              <div className="flex h-full gap-4 rounded-2xl border border-accent/25 bg-surface p-6 sm:p-7">
                <div className="flex flex-col items-center gap-2 pt-0.5">
                  <span className="font-serif text-xl text-accent-deep">
                    {pillar.number}
                  </span>
                  <CheckCircle2
                    className="h-4 w-4 text-primary"
                    aria-hidden="true"
                  />
                </div>
                <div className="space-y-2">
                  <h3 className="font-serif text-xl leading-snug text-foreground">
                    {pillar.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted">
                    {pillar.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
