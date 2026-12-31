import { ExternalLink } from "lucide-react";
import { Button } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { MediaPlayerCard } from "@/components/common/MediaPlayerCard";
import { Reveal } from "@/components/common/Reveal";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import {
  MEDIA_COLLECTION_URL,
  PODCAST_EPISODE,
  VIDEO_CLIPS,
} from "@/lib/media";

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
            action={
              <Button
                href={MEDIA_COLLECTION_URL}
                external
                variant="secondary"
                rightIcon={
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                }
              >
                Open Full Folder
              </Button>
            }
          />
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
          <Reveal className="flex lg:col-span-6">
            <MediaPlayerCard item={PODCAST_EPISODE} />
          </Reveal>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-6 lg:items-stretch">
            {VIDEO_CLIPS.map((clip, idx) => (
              <Reveal key={clip.id} delay={(idx + 1) * 0.08} className="flex">
                <MediaPlayerCard item={clip} />
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
