import { ArrowLeft, ArrowRight, Calendar, CheckCircle2, Info } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { Button } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { ImageSlot } from "@/components/common/ImageSlot";
import { JsonLd } from "@/components/common/JsonLd";
import { Reveal } from "@/components/common/Reveal";
import { Section } from "@/components/common/Section";
import { SpecialityIcon } from "@/components/common/SpecialityIcon";
import { DisplayHeading, Eyebrow, LeadText } from "@/components/common/Typography";
import { FinalCTA } from "@/components/home/FinalCTA";
import { CLINIC_LOCATIONS } from "@/lib/clinics";
import { DOCTOR_PROFILE } from "@/lib/doctor";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import { getSpecialityBySlug, getVerifiedSpecialities } from "@/lib/specialities";

export function generateStaticParams() {
  return getVerifiedSpecialities().map((item) => ({
    slug: item.slug,
  }));
}

type SpecialityPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: SpecialityPageProps): Promise<Metadata> {
  const { slug } = await params;
  const speciality = getSpecialityBySlug(slug);

  if (!speciality) {
    return buildPageMetadata({
      title: "Speciality Not Found",
      description: "Requested pediatric speciality page was not found.",
      path: `/specialities/${slug}`,
    });
  }

  return buildPageMetadata({
    title: `${speciality.title} in Thane`,
    description: `${speciality.shortDescription} Consult Dr. Namish Sawaria at Rosa Manhattan or Cosmos Regency in Thane West.`,
    path: `/specialities/${speciality.slug}`,
  });
}

export default async function SpecialityDetailPage({
  params,
}: SpecialityPageProps) {
  const { slug } = await params;
  const speciality = getSpecialityBySlug(slug);

  if (!speciality) {
    notFound();
  }

  const otherSpecialities = getVerifiedSpecialities().filter(
    (item) => item.slug !== speciality.slug
  );

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Specialities", path: "/specialities" },
          { name: speciality.title, path: `/specialities/${speciality.slug}` },
        ])}
      />
      <Section
        tone="ivory"
        spacing="default"
        className="bg-gradient-to-br from-background via-[#F5EFE9] to-surface-sage/50"
      >
        <Container className="space-y-8">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Specialities", href: "/specialities" },
              { label: speciality.title },
            ]}
          />

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-7">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-secondary/60 bg-surface text-primary">
                <SpecialityIcon name={speciality.iconName} className="h-6 w-6" />
              </div>
              <Eyebrow>Pediatric Care Area</Eyebrow>
              <DisplayHeading as="h1" size="hero">
                {speciality.title}
              </DisplayHeading>
              <LeadText>{speciality.overview}</LeadText>
              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap">
                <Button
                  href="/contact#appointment-inquiry"
                  className="w-full sm:w-auto"
                  leftIcon={<Calendar className="h-4 w-4" aria-hidden="true" />}
                >
                  Request an Appointment
                </Button>
                <Button
                  href="/clinics"
                  variant="secondary"
                  className="w-full sm:w-auto"
                >
                  Clinic Locations &amp; Timings
                </Button>
              </div>
            </div>

            {speciality.imageUrl ? (
              <div className="lg:col-span-5">
                <ImageSlot
                  src={speciality.imageUrl}
                  aspectRatio="landscape"
                  objectPositionClass={
                    speciality.slug === "general-pediatrics"
                      ? "object-[50%_22%]"
                      : "object-center"
                  }
                  priority
                  alt={speciality.imageAlt || speciality.title}
                  placeholderTitle={speciality.title}
                  placeholderHint={speciality.title}
                />
              </div>
            ) : null}
          </div>
        </Container>
      </Section>

      <Section tone="white" spacing="default" bordered>
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <Reveal className="space-y-6 lg:col-span-7">
              <h2 className="font-serif text-3xl text-foreground">
                Clinical Scope &amp; Parent Support
              </h2>
              <p className="text-base leading-relaxed text-muted">
                {speciality.shortDescription} Consultations are conducted
                personally by {DOCTOR_PROFILE.fullName} (
                {DOCTOR_PROFILE.qualifications.map((q) => q.degree).join(", ")}),
                bringing over {DOCTOR_PROFILE.yearsOfExperience} years of
                clinical experience in pediatric and newborn care.
              </p>

              {speciality.conditions.length > 0 ? (
                <div className="rounded-2xl border border-border bg-background p-6 space-y-4">
                  <h3 className="font-serif text-xl text-foreground">
                    Conditions &amp; Focus Areas
                  </h3>
                  <ul className="space-y-2.5 text-sm text-foreground">
                    {speciality.conditions.map((condition) => (
                      <li key={condition} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                          aria-hidden="true"
                        />
                        <span>{condition}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              <div className="flex items-start gap-3 rounded-2xl border border-border bg-background/70 p-5 text-xs leading-relaxed text-muted sm:text-sm">
                <Info
                  className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <p>
                  This page provides general practice information and is not a
                  substitute for medical diagnosis or personalized treatment
                  advice. For acute symptoms, please seek prompt in-person
                  medical care.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="space-y-6 lg:col-span-5">
              <div className="rounded-2xl border border-border bg-background p-6 space-y-4">
                <h3 className="font-serif text-xl text-foreground">
                  Available at Both Thane Clinics
                </h3>
                <div className="space-y-4 text-sm">
                  {CLINIC_LOCATIONS.map((clinic) => (
                    <div
                      key={clinic.id}
                      className="border-b border-border/70 pb-4 last:border-none last:pb-0 space-y-1"
                    >
                      <p className="font-medium text-foreground">
                        {clinic.address.building}
                      </p>
                      <p className="text-xs text-muted">
                        {clinic.formattedAddress}
                      </p>
                      <Link
                        href={`/contact?clinic=${clinic.id}#appointment-inquiry`}
                        className="inline-flex items-center gap-1 pt-1 text-xs font-medium text-primary hover:underline"
                      >
                        <span>Inquire for this clinic</span>
                        <ArrowRight className="h-3 w-3" aria-hidden="true" />
                      </Link>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-border bg-surface p-6 space-y-3">
                <h3 className="font-serif text-xl text-foreground">
                  Other Specialities
                </h3>
                <ul className="space-y-2 text-sm">
                  {otherSpecialities.map((other) => (
                    <li key={other.id}>
                      <Link
                        href={`/specialities/${other.slug}`}
                        className="inline-flex items-center gap-1.5 text-muted hover:text-primary transition-colors"
                      >
                        <ArrowRight className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                        <span>{other.title}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <div className="pt-2">
                  <Link
                    href="/specialities"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Back to all specialities</span>
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      <FinalCTA />
    </>
  );
}
