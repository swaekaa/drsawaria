import {
  ArrowRight,
  Building2,
  Calendar,
  CheckCircle2,
  GraduationCap,
  HeartHandshake,
  Stethoscope,
} from "lucide-react";
import { Badge } from "@/components/common/Badge";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { Button } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { ImageSlot } from "@/components/common/ImageSlot";
import { JsonLd } from "@/components/common/JsonLd";
import { Reveal } from "@/components/common/Reveal";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import { DisplayHeading, Eyebrow, LeadText } from "@/components/common/Typography";
import { FinalCTA } from "@/components/home/FinalCTA";
import { DOCTOR_PROFILE } from "@/lib/doctor";
import {
  buildBreadcrumbSchema,
  buildPageMetadata,
  buildPhysicianSchema,
} from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "About Dr. Namish Sawaria | Pediatrician in Thane",
  description:
    "Learn about Dr. Namish Sawaria (MBBS, DCH, DNB — KEM Hospital, Mumbai), Senior Consultant Pediatrician with 25+ years of experience in newborn and child healthcare in Thane.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={[
          buildPhysicianSchema(),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "About Doctor", path: "/about" },
          ]),
        ]}
      />
      {/* Hero / Introduction */}
      <Section
        tone="ivory"
        spacing="default"
        className="bg-gradient-to-br from-background via-[#F5EFE9] to-surface-sage/50"
      >
        <Container className="space-y-8">
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "About Doctor" }]}
          />

          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal className="space-y-6 lg:col-span-7">
              <div className="space-y-3">
                <Eyebrow>About Your Pediatrician</Eyebrow>
                <DisplayHeading as="h1" size="hero">
                  {DOCTOR_PROFILE.fullName}
                </DisplayHeading>
                <div className="flex flex-wrap gap-2 pt-1">
                  <Badge tone="forest">{DOCTOR_PROFILE.title}</Badge>
                  <Badge tone="sage">{DOCTOR_PROFILE.experienceLabel}</Badge>
                </div>
              </div>

              <LeadText>{DOCTOR_PROFILE.tagline}</LeadText>

              <p className="text-base leading-relaxed text-muted">
                Serving newborns, infants, toddlers, and children across Thane
                West from two independent clinics near Hiranandani Estate and in
                Waghbil.
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <Button
                  href="/contact#appointment-inquiry"
                  leftIcon={<Calendar className="h-4 w-4" aria-hidden="true" />}
                >
                  Request Consultation
                </Button>
                <Button
                  href="/clinics"
                  variant="secondary"
                  rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                >
                  View Clinic Timings
                </Button>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-5">
              <ImageSlot
                aspectRatio="portrait"
                priority
                alt={`Placeholder for authentic portrait of ${DOCTOR_PROFILE.fullName}`}
                placeholderTitle={DOCTOR_PROFILE.fullName}
                placeholderHint="Replace with verified portrait photograph of Dr. Namish Sawaria (public/images/doctor/)."
              />
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Biography & Medical Philosophy */}
      <Section tone="white" spacing="default" bordered ariaLabelledBy="bio-heading">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <Reveal className="space-y-6 lg:col-span-7">
              <SectionHeading
                headingId="bio-heading"
                eyebrow="Professional Biography"
                title="Over 25 years dedicated to child health."
              />

              <div className="space-y-4 text-base leading-relaxed text-foreground/90">
                {DOCTOR_PROFILE.biography.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-5">
              <div className="rounded-2xl border border-border bg-background p-6 sm:p-8 space-y-5">
                <div className="flex items-center gap-2.5 text-primary">
                  <HeartHandshake className="h-5 w-5 text-accent" aria-hidden="true" />
                  <h2 className="font-serif text-2xl text-foreground">
                    Medical Philosophy
                  </h2>
                </div>
                <p className="text-sm leading-relaxed text-muted">
                  Pediatric visits are as much about reassuring worried parents
                  as they are about diagnosing symptoms. Dr. Sawaria believes in:
                </p>
                <ul className="space-y-3 text-sm text-foreground">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>
                      Unhurried consultations that consider each child&apos;s
                      ongoing medical history.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>
                      Gentle examination techniques so young children feel safe
                      rather than frightened.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>
                      Clear, practical explanations for parents regarding
                      medications, warning signs, and follow-up care.
                    </span>
                  </li>
                </ul>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Qualifications, Experience & Expertise */}
      <Section tone="ivory" spacing="default" ariaLabelledBy="credentials-heading">
        <Container className="space-y-12">
          <SectionHeading
            headingId="credentials-heading"
            eyebrow="Credentials & Training"
            title="Academic background and hospital experience."
          />

          <div className="grid gap-6 lg:grid-cols-3">
            {/* Qualifications */}
            <Reveal>
              <div className="flex h-full flex-col rounded-2xl border border-border bg-surface p-6 sm:p-7 space-y-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-secondary/50 bg-background text-primary">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-serif text-xl text-foreground">
                  Medical Qualifications
                </h3>
                <ul className="space-y-3 text-sm">
                  {DOCTOR_PROFILE.qualifications.map((qual) => (
                    <li
                      key={qual.degree}
                      className="border-b border-border/70 pb-3 last:border-none last:pb-0"
                    >
                      <p className="font-semibold text-foreground">
                        {qual.degree} — {qual.fullName}
                      </p>
                      <p className="text-xs text-muted">{qual.institution}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            {/* Areas of Expertise */}
            <Reveal delay={0.06}>
              <div className="flex h-full flex-col rounded-2xl border border-border bg-surface p-6 sm:p-7 space-y-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-secondary/50 bg-background text-primary">
                  <Stethoscope className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-serif text-xl text-foreground">
                  Areas of Specialization
                </h3>
                <ul className="space-y-2.5 text-sm text-foreground">
                  {DOCTOR_PROFILE.coreSpecializations.map((spec) => (
                    <li key={spec} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            {/* Hospital & Community Experience */}
            <Reveal delay={0.12}>
              <div className="flex h-full flex-col rounded-2xl border border-border bg-surface p-6 sm:p-7 space-y-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-secondary/50 bg-background text-primary">
                  <Building2 className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-serif text-xl text-foreground">
                  Hospital &amp; Community Roles
                </h3>
                <ul className="space-y-3 text-sm">
                  {DOCTOR_PROFILE.affiliations.map((aff) => (
                    <li
                      key={aff.organization}
                      className="border-b border-border/70 pb-3 last:border-none last:pb-0"
                    >
                      <p className="font-semibold text-foreground">
                        {aff.organization}
                      </p>
                      <p className="text-muted">{aff.role}</p>
                      <p className="text-xs text-muted">
                        {aff.location} &bull;{" "}
                        {aff.status === "current" ? "Current" : "Previous"}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Clinic Gallery Placeholders */}
      <Section tone="white" spacing="default" bordered ariaLabelledBy="gallery-heading">
        <Container className="space-y-10">
          <SectionHeading
            headingId="gallery-heading"
            eyebrow="Practice Environment"
            title="Inside our Thane West clinics."
            description="Dedicated spaces for authentic consultation room and clinic photography."
          />

          <div className="grid gap-6 md:grid-cols-2">
            <Reveal>
              <ImageSlot
                aspectRatio="landscape"
                alt="Placeholder for Rosa Manhattan clinic interior photograph"
                placeholderTitle="Rosa Manhattan Clinic"
                placeholderHint="Replace with verified photograph of Rosa Manhattan, Office 1 (public/images/clinics/)."
              />
            </Reveal>
            <Reveal delay={0.08}>
              <ImageSlot
                aspectRatio="landscape"
                alt="Placeholder for Cosmos Regency clinic interior photograph"
                placeholderTitle="Cosmos Regency Clinic"
                placeholderHint="Replace with verified photograph of Cosmos Regency, Shop 16 (public/images/clinics/)."
              />
            </Reveal>
          </div>
        </Container>
      </Section>

      <FinalCTA />
    </>
  );
}
