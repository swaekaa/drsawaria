import { ArrowRight, CheckCircle2, Info, Video } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { Button } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { JsonLd } from "@/components/common/JsonLd";
import { Reveal } from "@/components/common/Reveal";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import { SpecialityIcon } from "@/components/common/SpecialityIcon";
import { FinalCTA } from "@/components/home/FinalCTA";
import { getBlurDataUrl } from "@/lib/blur-placeholders";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import { getVerifiedSpecialities } from "@/lib/specialities";

export const metadata = buildPageMetadata({
  title: "Pediatric Specialities & Care Areas | Thane West",
  description:
    "Explore pediatric and newborn care services offered by Dr. Namish Sawaria in Thane West: newborn care, vaccinations, respiratory & allergy care, and childhood infections.",
  path: "/specialities",
});

export default function SpecialitiesPage() {
  const specialities = getVerifiedSpecialities();

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Specialities", path: "/specialities" },
        ])}
      />
      <Section
        tone="ivory"
        spacing="default"
        className="bg-gradient-to-br from-background via-[#F5EFE9] to-surface-sage/50"
      >
        <Container className="space-y-8">
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "Specialities" }]}
          />

          <SectionHeading
            as="h1"
            size="hero"
            eyebrow="Pediatric Specialities"
            title="Focused medical care for infants, children, and families."
            description="Consultations with Dr. Namish Sawaria cover newborn health, routine immunizations, respiratory conditions, and acute childhood illnesses across two clinics in Thane West."
          />
        </Container>
      </Section>

      <Section tone="white" spacing="default" bordered ariaLabelledBy="all-specialities-heading">
        <Container className="space-y-10">
          <h2 id="all-specialities-heading" className="sr-only">
            Verified clinical focus areas
          </h2>

          <div className="grid gap-6 md:grid-cols-2">
            {specialities.map((item, idx) => {
              const blurDataURL = item.imageUrl
                ? getBlurDataUrl(item.imageUrl)
                : undefined;
              return (
              <Reveal key={item.id} delay={idx * 0.05}>
                <article className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-border bg-background/60 transition-colors duration-200 hover:border-primary/35 hover:bg-surface">
                  <div>
                    {item.imageUrl ? (
                      <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-border/80 bg-surface-sage">
                        <Image
                          src={item.imageUrl}
                          alt={item.imageAlt || item.title}
                          fill
                          placeholder={blurDataURL ? "blur" : undefined}
                          blurDataURL={blurDataURL}
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className={`object-cover transition-transform duration-300 group-hover:scale-[1.03] ${
                            item.slug === "general-pediatrics"
                              ? "object-[50%_22%]"
                              : "object-center"
                          }`}
                        />
                      </div>
                    ) : null}

                    <div className="space-y-5 p-6 sm:p-8">
                      <div className="flex items-center gap-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-secondary/60 bg-surface text-primary">
                          <SpecialityIcon name={item.iconName} className="h-6 w-6" />
                        </div>
                        <h3 className="font-serif text-2xl leading-snug text-foreground">
                          {item.title}
                        </h3>
                      </div>

                      <p className="text-sm leading-relaxed text-muted sm:text-base">
                        {item.overview}
                      </p>

                      {item.conditions.length > 0 ? (
                        <div className="space-y-2 border-t border-border/70 pt-4">
                          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                            Key Areas Addressed
                          </p>
                          <ul className="space-y-1.5 text-sm text-foreground">
                            {item.conditions.map((condition) => (
                              <li
                                key={condition}
                                className="flex items-start gap-2"
                              >
                                <CheckCircle2
                                  className="mt-0.5 h-4 w-4 shrink-0 text-primary/75"
                                  aria-hidden="true"
                                />
                                <span>{condition}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ) : null}
                    </div>
                  </div>

                  <div className="mx-6 mb-6 flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-5 sm:mx-8 sm:mb-8">
                    <Link
                      href={`/specialities/${item.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline underline-offset-4"
                    >
                      <span>Read full overview</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>

                    <Button
                      href="/contact#appointment-inquiry"
                      variant="secondary"
                      size="sm"
                    >
                      Inquire
                    </Button>
                  </div>
                </article>
              </Reveal>
              );
            })}
          </div>

          <Reveal>
            <div className="flex flex-col gap-5 rounded-2xl border border-primary/20 bg-surface-sage/50 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-surface text-primary">
                  <Video className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="space-y-1.5">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                    Clinic Facilities &amp; Consultation Options
                  </p>
                  <h2 className="font-serif text-2xl text-foreground">
                    Online consultations available by appointment.
                  </h2>
                  <p className="max-w-2xl text-sm leading-relaxed text-muted">
                    Alongside in-clinic pediatric checkups and vaccinations at
                    Rosa Manhattan and Cosmos Regency, online consultations by
                    appointment are available for follow-ups and general
                    pediatric guidance.
                  </p>
                </div>
              </div>
              <Button
                href="/contact#appointment-inquiry"
                size="sm"
                className="w-full shrink-0 sm:w-auto"
                rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              >
                Request Online Slot
              </Button>
            </div>
          </Reveal>

          <div className="flex items-start gap-3 rounded-2xl border border-border bg-background p-5 text-[13px] leading-relaxed text-muted sm:text-sm">
            <Info
              className="mt-0.5 h-4 w-4 shrink-0 text-primary"
              aria-hidden="true"
            />
            <p>
              Descriptions above summarize clinical areas listed by Dr.
              Sawaria&apos;s practice for general parent awareness and do not
              replace an in-person clinical evaluation.
            </p>
          </div>
        </Container>
      </Section>

      <FinalCTA />
    </>
  );
}
