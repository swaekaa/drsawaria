import { MessageSquareQuote } from "lucide-react";
import { Container } from "@/components/common/Container";
import { Reveal } from "@/components/common/Reveal";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import { getApprovedTestimonials } from "@/lib/testimonials";

/**
 * Patient feedback section.
 * Displays verified testimonials once permission is confirmed, or a clean placeholder state.
 */
export function Testimonials() {
  const approvedTestimonials = getApprovedTestimonials();

  return (
    <Section
      tone="white"
      spacing="default"
      bordered
      ariaLabelledBy="testimonials-heading"
    >
      <Container className="space-y-10">
        <SectionHeading
          headingId="testimonials-heading"
          eyebrow="Families We Serve"
          title="Words from parents."
          align="center"
          description="Authentic parent perspectives shared with permission."
        />

        {approvedTestimonials.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2">
            {approvedTestimonials.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.06}>
                <blockquote className="flex h-full flex-col justify-between rounded-2xl border border-border bg-background p-6 sm:p-8">
                  <p className="text-base leading-relaxed text-foreground">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <footer className="mt-5 border-t border-border/70 pt-4 text-sm">
                    <cite className="font-medium not-italic text-primary">
                      {item.author}
                    </cite>
                    {item.source ? (
                      <span className="ml-2 text-xs text-muted">
                        &bull; {item.source}
                      </span>
                    ) : null}
                  </footer>
                </blockquote>
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal>
            <div className="mx-auto max-w-2xl rounded-2xl border border-dashed border-secondary bg-background/70 px-6 py-10 text-center sm:px-10">
              <div className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-full border border-secondary/60 bg-surface text-primary">
                <MessageSquareQuote className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-xl text-foreground">
                Verified Parent Testimonials Coming Soon
              </h3>
              <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-muted">
                We publish patient feedback only after confirming review source
                and family permission. Verified parent experiences will appear
                here once confirmed.
              </p>
            </div>
          </Reveal>
        )}
      </Container>
    </Section>
  );
}
