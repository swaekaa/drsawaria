import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { Reveal } from "@/components/common/Reveal";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import { SpecialityIcon } from "@/components/common/SpecialityIcon";
import { getBlurDataUrl } from "@/lib/blur-placeholders";
import { getVerifiedSpecialities } from "@/lib/specialities";

/**
 * Editorial grid displaying verified pediatric specialities with relevant photography.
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
        <Reveal>
          <SectionHeading
            headingId="specialities-heading"
            eyebrow="Clinical Focus Areas"
            title="Pediatric care across infancy and childhood."
            description="Consultations covering newborn care, routine vaccinations, respiratory allergies, and common childhood infections."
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
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {verifiedSpecialities.map((item, idx) => {
            const isWarm = idx % 2 === 1;
            const isPortraitCrop = item.slug === "general-pediatrics";
            const blurDataURL = item.imageUrl
              ? getBlurDataUrl(item.imageUrl)
              : undefined;
            return (
              <Reveal key={item.id} delay={idx * 0.08}>
                <article className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-border bg-background/70 transition-all duration-300 hover:-translate-y-1 hover:border-primary/35 hover:bg-surface">
                  <div>
                    {item.imageUrl ? (
                      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border/80 bg-surface-sage">
                        <Image
                          src={item.imageUrl}
                          alt={item.imageAlt || item.title}
                          fill
                          placeholder={blurDataURL ? "blur" : undefined}
                          blurDataURL={blurDataURL}
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className={`object-cover transition-transform duration-300 group-hover:scale-[1.03] ${
                            isPortraitCrop ? "object-[50%_22%]" : "object-center"
                          }`}
                        />
                      </div>
                    ) : null}

                    <div className="space-y-3.5 p-6">
                      <div className="flex items-center gap-3">
                        <div
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                            isWarm
                              ? "border-accent/35 bg-surface-warm text-accent-deep group-hover:bg-accent group-hover:text-white"
                              : "border-secondary/60 bg-surface-sage text-primary group-hover:bg-primary group-hover:text-white"
                          }`}
                        >
                          <SpecialityIcon name={item.iconName} className="h-4 w-4" />
                        </div>
                        <h3 className="font-serif text-xl leading-snug text-foreground">
                          {item.title}
                        </h3>
                      </div>

                      <p className="text-sm leading-relaxed text-muted">
                        {item.shortDescription}
                      </p>
                    </div>
                  </div>

                  <div className="mx-6 mb-6 border-t border-border/70 pt-4">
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

          <Reveal delay={verifiedSpecialities.length * 0.08}>
            <div className="flex h-full flex-col justify-between rounded-2xl border border-primary/15 bg-primary p-6 sm:p-7 text-white">
              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-secondary">
                  Need Guidance?
                </p>
                <h3 className="font-serif text-2xl leading-snug text-white">
                  Not sure which consultation your child needs?
                </h3>
                <p className="text-sm leading-relaxed text-white/80">
                  Reach out to our Thane West clinics for guidance on routine
                  vaccinations, newborn checks, or acute pediatric visits. Online
                  consultations by appointment are also available.
                </p>
              </div>
              <div className="mt-6 pt-2">
                <Button
                  href="/contact#appointment-inquiry"
                  variant="accent"
                  size="sm"
                  className="w-full sm:w-auto"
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
