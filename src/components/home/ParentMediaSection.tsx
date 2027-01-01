import { Container } from "@/components/common/Container";
import { Reveal } from "@/components/common/Reveal";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import { MediaShowcaseGrid } from "@/components/home/MediaShowcaseGrid";

interface ParentMediaSectionProps {
  tone?: "ivory" | "white" | "sage" | "warm";
  headingId?: string;
}

/**
 * Asymmetric showcase presenting Dr. Sawaria's Doctor Saab podcast episode
 * alongside two vertical parent-guidance fever clips.
 */
export function ParentMediaSection({
  tone = "sage",
  headingId = "parent-media-heading",
}: ParentMediaSectionProps) {
  return (
    <Section tone={tone} spacing="default" bordered ariaLabelledBy={headingId}>
      <Container className="space-y-10">
        <Reveal>
          <SectionHeading
            headingId={headingId}
            eyebrow="Podcast & Parent Guidance"
            title="Watch Dr. Sawaria on fever & child care."
            description="Conversations from the Doctor Saab podcast and short guidance clips answering parents' most common questions about high fever, sponging, and febrile seizures."
          />
        </Reveal>

        <MediaShowcaseGrid />
      </Container>
    </Section>
  );
}
