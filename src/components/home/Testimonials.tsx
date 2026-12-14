import { ExternalLink, MessageSquareQuote, Quote } from "lucide-react";
import { Button } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { Reveal } from "@/components/common/Reveal";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import { SITE_CONFIG } from "@/lib/config";
import { getApprovedTestimonials } from "@/lib/testimonials";

/**
 * Patient feedback section displaying verified reviews and a direct Google Reviews link.
 */
export function Testimonials() {
  const approvedTestimonials = getApprovedTestimonials();
  const googleReviewsUrl = SITE_CONFIG.social.googleBusiness;

  return (
    <Section
      tone="white"
      spacing="default"
      bordered
      ariaLabelledBy="testimonials-heading"
    >
      <Container className="space-y-12">
        <SectionHeading
          headingId="testimonials-heading"
          eyebrow="Families We Serve"
          title="Words from parents."
          align="center"
          description="Authentic parent experiences with Dr. Namish Sawaria's pediatric care in Thane West."
        />

        {approvedTestimonials.length > 0 ? (
          <>
            <div className="grid gap-6 md:grid-cols-2">
              {approvedTestimonials.map((item, idx) => (
                <Reveal key={item.id} delay={idx * 0.06}>
                  <blockquote
                    className={`flex h-full flex-col justify-between rounded-2xl border border-border border-t-2 bg-background/70 p-6 sm:p-8 ${
                      idx % 2 === 0
                        ? "border-t-primary/60"
                        : "border-t-accent/70"
                    }`}
                  >
                    <div className="space-y-4">
                      <div
                        className={`inline-flex h-9 w-9 items-center justify-center rounded-xl ${
                          idx % 2 === 0
                            ? "bg-surface-sage text-primary"
                            : "bg-surface-warm text-accent-deep"
                        }`}
                      >
                        <Quote className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <p className="text-base leading-relaxed text-foreground">
                        &ldquo;{item.quote}&rdquo;
                      </p>
                    </div>
                    <footer className="mt-6 flex items-center justify-between border-t border-border/70 pt-4 text-sm">
                      <cite className="font-medium not-italic text-primary">
                        {item.author}
                      </cite>
                      {item.source ? (
                        <span className="text-xs text-muted">{item.source}</span>
                      ) : null}
                    </footer>
                  </blockquote>
                </Reveal>
              ))}
            </div>

            {googleReviewsUrl ? (
              <div className="flex justify-center pt-2">
                <Button
                  href={googleReviewsUrl}
                  external
                  variant="secondary"
                  rightIcon={
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  }
                >
                  Read More Reviews on Google
                </Button>
              </div>
            ) : null}
          </>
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
