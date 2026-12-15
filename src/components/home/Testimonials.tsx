import { ExternalLink, MessageSquareQuote, Quote, Star } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { Reveal } from "@/components/common/Reveal";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import { SITE_CONFIG } from "@/lib/config";
import {
  getApprovedTestimonials,
  GOOGLE_REVIEWS_SUMMARY,
} from "@/lib/testimonials";

/**
 * Patient feedback section displaying verbatim Google reviews and verified rating summary.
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
      <Container className="space-y-10">
        <div className="space-y-5 text-center">
          <SectionHeading
            headingId="testimonials-heading"
            eyebrow="Families We Serve"
            title="Words from parents."
            align="center"
            description="Authentic Google reviews from families visiting Dr. Namish Sawaria in Thane West."
          />

          <div className="inline-flex items-center gap-2.5 rounded-full border border-border bg-background px-4 py-1.5 text-sm">
            <span className="font-semibold text-foreground">
              {GOOGLE_REVIEWS_SUMMARY.rating}
            </span>
            <span
              className="flex items-center gap-0.5 text-accent-deep"
              aria-label={`${GOOGLE_REVIEWS_SUMMARY.rating} out of 5 stars`}
            >
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star
                  key={idx}
                  className="h-3.5 w-3.5 fill-current"
                  aria-hidden="true"
                />
              ))}
            </span>
            <span className="text-xs text-muted">
              Based on {GOOGLE_REVIEWS_SUMMARY.reviewCount}{" "}
              {GOOGLE_REVIEWS_SUMMARY.platform}
            </span>
          </div>
        </div>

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
                      <div className="flex items-center justify-between gap-3">
                        <div
                          className={`inline-flex h-9 w-9 items-center justify-center rounded-xl ${
                            idx % 2 === 0
                              ? "bg-surface-sage text-primary"
                              : "bg-surface-warm text-accent-deep"
                          }`}
                        >
                          <Quote className="h-4 w-4" aria-hidden="true" />
                        </div>

                        <div
                          className="flex items-center gap-0.5 text-accent-deep"
                          aria-label={`${item.rating} out of 5 stars`}
                        >
                          {Array.from({ length: item.rating }).map((_, sIdx) => (
                            <Star
                              key={sIdx}
                              className="h-3.5 w-3.5 fill-current"
                              aria-hidden="true"
                            />
                          ))}
                        </div>
                      </div>

                      <p className="text-base leading-relaxed text-foreground">
                        &ldquo;{item.quote}&rdquo;
                      </p>
                    </div>
                    <footer className="mt-6 flex items-center justify-between gap-3 border-t border-border/70 pt-4 text-sm">
                      <div className="flex items-center gap-3">
                        <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-border bg-surface-sage">
                          <Image
                            src={item.avatarUrl}
                            alt={`${item.author} display picture`}
                            width={44}
                            height={44}
                            className="h-full w-full scale-110 object-cover"
                          />
                        </div>
                        <div>
                          <cite className="block font-medium not-italic text-primary">
                            {item.author}
                          </cite>
                          <span className="text-xs text-muted">
                            {item.source}
                          </span>
                        </div>
                      </div>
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
                  Read All {GOOGLE_REVIEWS_SUMMARY.reviewCount} Reviews on Google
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
