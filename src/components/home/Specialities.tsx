import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { Reveal } from "@/components/common/Reveal";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import { SpecialityIcon } from "@/components/common/SpecialityIcon";
import { getVerifiedSpecialities } from "@/lib/specialities";

/**
 * Editorial grid displaying verified pediatric specialities and conditions treated.
 */
export function Specialities() {
  const verifiedSpecialities = getVerifiedSpecialities().filter(
    (item) => item.featuredOnHome
  );

  return (
    <Section
      tone="white"
      spacing="default"
      bordered
      ariaLabelledBy="specialities-heading"
    >
      <Container className="space-y-12">
        <SectionHeading
          headingId="specialities-heading"
          eyebrow="Clinical Focus Areas"
          title="Thoughtful care across newborn and childhood health."
          description="Evidence-based pediatric consultations covering newborn care, immunizations, respiratory allergies, and common childhood infections."
          action={
            <Button
              href="/specialities"
              variant="secondary"
              rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
            >
              All Specialities
            </Button>
          }
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {verifiedSpecialities.map((item, idx) => {
            const isWarm = idx % 2 === 1;
            return (
              <Reveal key={item.id} delay={idx * 0.05}>
                <article
                  className={`group flex h-full flex-col justify-between rounded-2xl border border-border border-t-2 bg-background/70 p-6 transition-colors duration-200 hover:border-secondary hover:bg-surface ${
                    isWarm ? "border-t-accent/70" : "border-t-primary/65"
                  }`}
                >
                  <div className="space-y-4">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl border transition-colors ${
                        isWarm
                          ? "border-accent/35 bg-surface-warm text-accent-deep group-hover:bg-accent group-hover:text-white"
                          : "border-secondary/60 bg-surface-sage text-primary group-hover:bg-primary group-hover:text-white"
                      }`}
                    >
                      <SpecialityIcon name={item.iconName} />
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-serif text-xl leading-snug text-foreground">
                        {item.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-muted">
                        {item.shortDescription}
                      </p>
                    </div>

                    {item.conditions.length > 0 ? (
                      <ul className="flex flex-wrap gap-1.5 pt-1">
                        {item.conditions.slice(0, 3).map((condition) => (
                          <li
                            key={condition}
                            className="rounded-full border border-border bg-surface px-2.5 py-0.5 text-xs text-muted"
                          >
                            {condition}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>

                  <div className="mt-6 border-t border-border/70 pt-4">
                    <Link
                      href={`/specialities/${item.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline underline-offset-4"
                    >
                      <span>Learn More</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </article>
              </Reveal>
            );
          })}

          <Reveal delay={verifiedSpecialities.length * 0.05}>
            <div className="flex h-full flex-col justify-between rounded-2xl border border-primary/15 bg-primary p-6 text-white">
              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-secondary">
                  Need Guidance?
                </p>
                <h3 className="font-serif text-2xl leading-snug text-white">
                  Not sure which consultation your child needs?
                </h3>
                <p className="text-sm leading-relaxed text-white/80">
                  Reach out to our Thane West clinics for guidance on routine
                  vaccinations, newborn checks, or acute pediatric visits.
                </p>
              </div>
              <div className="mt-6 pt-2">
                <Button
                  href="/contact#appointment-inquiry"
                  variant="accent"
                  size="sm"
                  rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                >
                  Send Inquiry
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
