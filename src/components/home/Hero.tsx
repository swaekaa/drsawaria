import { ArrowRight, Calendar, MapPin, Phone } from "lucide-react";
import { Badge } from "@/components/common/Badge";
import { Button } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { ImageSlot } from "@/components/common/ImageSlot";
import { Reveal } from "@/components/common/Reveal";
import { ScrollParallax } from "@/components/common/ScrollParallax";
import { Section } from "@/components/common/Section";
import { DisplayHeading, Eyebrow, LeadText } from "@/components/common/Typography";
import { formatTelHref, SITE_CONFIG } from "@/lib/config";
import { DOCTOR_PROFILE } from "@/lib/doctor";

/**
 * Homepage editorial hero featuring compassionate positioning, clear appointment CTAs,
 * and a dedicated portrait frame for authentic clinical photography.
 */
export function Hero() {
  return (
    <Section
      tone="ivory"
      spacing="none"
      className="bg-gradient-to-br from-background via-[#F5EFE9] to-surface-sage/60 py-12 sm:py-16 lg:py-24"
    >
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          <Reveal className="space-y-7 lg:col-span-6">
            <div className="space-y-4">
              <Eyebrow>Compassionate Pediatric Care</Eyebrow>
              <DisplayHeading as="h1" size="hero">
                Healthy beginnings.{" "}
                <span className="italic text-primary">Happier futures.</span>
              </DisplayHeading>
              <LeadText className="max-w-xl">
                Trusted newborn, infant, and child healthcare led by{" "}
                <span className="font-medium text-foreground">
                  {DOCTOR_PROFILE.fullName}
                </span>{" "}
                ({DOCTOR_PROFILE.qualifications.map((q) => q.degree).join(", ")}
                ), with over {DOCTOR_PROFILE.yearsOfExperience} years of
                clinical experience caring for families across Thane West.
              </LeadText>
            </div>

            <div className="flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
              <Button
                href="/contact#appointment-inquiry"
                size="lg"
                className="w-full sm:w-auto"
                leftIcon={<Calendar className="h-4 w-4" aria-hidden="true" />}
              >
                Book an Appointment
              </Button>
              <Button
                href="#clinics"
                variant="secondary"
                size="lg"
                className="w-full sm:w-auto"
                rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              >
                Explore Our Clinics
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-border pt-6 text-sm text-muted">
              <a
                href={formatTelHref(SITE_CONFIG.contact.primaryPhone)}
                className="inline-flex items-center gap-2 font-medium text-primary hover:underline underline-offset-4"
              >
                <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
                <span>{SITE_CONFIG.contact.primaryPhone}</span>
              </a>
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-accent" aria-hidden="true" />
                <span>Hiranandani Estate &amp; Waghbil, Thane West</span>
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.12} direction="scale" className="relative lg:col-span-6">
            <ScrollParallax offset={14} className="relative mx-auto max-w-lg lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute -top-4 -right-4 -z-10 hidden h-full w-full rounded-2xl border border-accent/35 bg-surface-warm sm:block"
              />
              <ImageSlot
                src="/images/doctor/dr-namish-sawaria-portrait.jpg"
                aspectRatio="portrait"
                objectPositionClass="object-[50%_36%]"
                imageClassName="scale-[1.48] origin-[50%_37%]"
                priority
                alt="Dr. Namish Sawaria seated at his pediatric clinic consultation desk with stethoscope"
                placeholderTitle="Authentic Clinical Photography"
                placeholderHint="Dr. Namish Sawaria portrait"
                className="max-h-[34rem] w-full"
              />

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-primary/20 bg-primary px-5 py-4 text-white sm:absolute sm:right-5 sm:bottom-5 sm:left-5 sm:mt-0">
                <div>
                  <p className="font-serif text-lg leading-snug text-white">
                    {DOCTOR_PROFILE.fullName}
                  </p>
                  <p className="text-xs text-secondary">
                    {DOCTOR_PROFILE.title} &bull; L.H. Hiranandani Hospital
                  </p>
                </div>
                <Badge tone="terracotta" className="bg-[#A9603F] text-white border-[#A9603F]">
                  {DOCTOR_PROFILE.experienceLabel}
                </Badge>
              </div>
            </ScrollParallax>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
