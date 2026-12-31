import { Container } from "@/components/common/Container";
import { MediaPlayerCard } from "@/components/common/MediaPlayerCard";
import { Reveal } from "@/components/common/Reveal";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import { PODCAST_EPISODE, VIDEO_CLIPS } from "@/lib/media";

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

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-12 lg:items-stretch">
          <Reveal className="flex h-full sm:col-span-2 lg:col-span-6">
            <MediaPlayerCard item={PODCAST_EPISODE} />
          </Reveal>

          {VIDEO_CLIPS.map((clip, idx) => (
            <Reveal
              key={clip.id}
              delay={(idx + 1) * 0.08}
              className="flex h-full lg:col-span-3"
            >
              <MediaPlayerCard item={clip} />
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
