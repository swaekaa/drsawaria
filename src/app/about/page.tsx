import {
  ArrowRight,
  Award,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  GraduationCap,
  HeartHandshake,
  MapPin,
  Phone,
  Stethoscope,
} from "lucide-react";
import Image from "next/image";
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
import { ParentMediaSection } from "@/components/home/ParentMediaSection";
import { getBlurDataUrl } from "@/lib/blur-placeholders";
import { formatTelHref } from "@/lib/config";
import { DOCTOR_PROFILE } from "@/lib/doctor";
import {
  buildBreadcrumbSchema,
  buildPageMetadata,
  buildPhysicianSchema,
} from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "About Dr. Namish Sawaria | Pediatrician in Thane",
  description:
    "Learn about Dr. Namish Sawaria (MBBS, DCH, DNB from KEM Hospital, Mumbai), Senior Consultant Pediatrician with over 25 years of experience in newborn and child healthcare in Thane.",
  path: "/about",
});

export default function AboutPage() {
  const hospitalCards = DOCTOR_PROFILE.affiliations.filter((aff) =>
    Boolean(aff.imageUrl)
  );
  const honoraryHospital = DOCTOR_PROFILE.affiliations.find(
    (aff) => aff.status === "current" && !aff.imageUrl
  );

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

              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap">
                <Button
                  href="/contact#appointment-inquiry"
                  className="w-full sm:w-auto"
                  leftIcon={<Calendar className="h-4 w-4" aria-hidden="true" />}
                >
                  Request Consultation
                </Button>
                <Button
                  href="/clinics"
                  variant="secondary"
                  className="w-full sm:w-auto"
                  rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                >
                  View Clinic Timings
                </Button>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-5">
              <ImageSlot
                src="/images/doctor/dr-namish-sawaria-portrait.jpg"
                aspectRatio="portrait"
                objectPositionClass="object-[50%_36%]"
                imageClassName="scale-[1.48] origin-[50%_37%]"
                priority
                alt={`Portrait of ${DOCTOR_PROFILE.fullName} at his clinic consultation desk`}
                placeholderTitle={DOCTOR_PROFILE.fullName}
                placeholderHint="Portrait of Dr. Namish Sawaria"
              />
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Biography & Medical Philosophy */}
      <Section tone="white" spacing="default" bordered ariaLabelledBy="bio-heading">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
            <Reveal className="flex flex-col justify-between space-y-6 lg:col-span-7">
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

            <Reveal delay={0.08} className="flex flex-col gap-5 lg:col-span-5">
              <div className="flex flex-1 flex-col justify-center space-y-4 rounded-2xl border border-border bg-background p-6 sm:p-7">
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

              <div className="rounded-2xl border border-border bg-surface-warm/60 p-6 sm:p-7 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                  Practice at a Glance
                </p>
                <ul className="space-y-2.5 text-sm text-foreground">
                  <li className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>
                      Two independent Thane West clinics: Rosa Manhattan (near
                      Hiranandani Estate) &amp; Cosmos Regency (Waghbil).
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>
                      Hon. Paediatrician at Dr. L.H. Hiranandani Hospital;
                      Visiting Consultant at KIMS, Currae &amp; Tieten Hospitals.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Award className="mt-0.5 h-4 w-4 shrink-0 text-accent-deep" aria-hidden="true" />
                    <span>
                      Founder of Jan Seva Se Man Seva Charitable Trust for free
                      children&apos;s health camps.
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

          <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
            <div className="flex flex-col gap-6 lg:col-span-6">
              {/* Qualifications */}
              <Reveal className="flex flex-1">
                <div className="flex w-full flex-col space-y-4 rounded-2xl border border-border bg-surface p-6 sm:p-7">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-secondary/50 bg-background text-primary">
                      <GraduationCap className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-serif text-xl text-foreground">
                      Medical Qualifications
                    </h3>
                  </div>
                  <ul className="space-y-3 text-sm">
                    {DOCTOR_PROFILE.qualifications.map((qual) => (
                      <li
                        key={qual.degree}
                        className="border-b border-border/70 pb-3 last:border-none last:pb-0"
                      >
                        <p className="font-semibold text-foreground">
                          {qual.degree}: {qual.fullName}
                        </p>
                        <p className="text-[13px] text-muted">{qual.institution}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              {/* Areas of Expertise */}
              <Reveal delay={0.06} className="flex flex-1">
                <div className="flex w-full flex-col space-y-4 rounded-2xl border border-border bg-surface p-6 sm:p-7">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-secondary/50 bg-background text-primary">
                      <Stethoscope className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-serif text-xl text-foreground">
                      Areas of Specialization
                    </h3>
                  </div>
                  <ul className="space-y-3 text-sm text-foreground">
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
            </div>

            {/* Hospital & Community Experience */}
            <Reveal delay={0.12} className="flex lg:col-span-6">
              <div className="flex w-full flex-col space-y-4 rounded-2xl border border-border bg-surface p-6 sm:p-7">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-secondary/50 bg-background text-primary">
                    <Building2 className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-serif text-xl text-foreground">
                    Hospital &amp; Community Roles
                  </h3>
                </div>
                <ul className="flex flex-1 flex-col justify-between gap-3 text-sm">
                  {DOCTOR_PROFILE.affiliations.map((aff) => (
                    <li
                      key={aff.organization}
                      className="border-b border-border/70 pb-3 last:border-none last:pb-0"
                    >
                      <p className="font-semibold text-foreground">
                        {aff.organization}
                      </p>
                      <p className="text-muted">{aff.role}</p>
                      {aff.schedule ? (
                        <p className="text-[13px] font-medium text-primary">
                          {aff.schedule}
                        </p>
                      ) : null}
                      {aff.emergencyPhone ? (
                        <p className="text-[13px] text-muted">
                          Emergency &amp; night calls:{" "}
                          <a
                            href={formatTelHref(aff.emergencyPhone)}
                            className="font-medium text-primary hover:underline underline-offset-4"
                          >
                            {aff.emergencyPhone}
                          </a>
                        </p>
                      ) : null}
                      <p className="text-[13px] text-muted">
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

      {/* Visiting Consultant Hospitals */}
      {hospitalCards.length > 0 ? (
        <Section
          tone="white"
          spacing="default"
          bordered
          ariaLabelledBy="hospitals-heading"
        >
          <Container className="space-y-10">
            <SectionHeading
              headingId="hospitals-heading"
              eyebrow="Hospital Affiliations"
              title="Honorary &amp; Visiting Consultant at leading Thane hospitals."
              description="Alongside his private clinics in Thane West, Dr. Sawaria serves as Hon. Paediatrician at Dr. L.H. Hiranandani Hospital and Visiting Consultant Paediatrician at KIMS Hospitals, Currae Hospital, and Tieten Medicity. For emergency and night care, families can also contact these affiliated hospitals directly."
            />

            {honoraryHospital ? (
              <Reveal>
                <div className="rounded-2xl border border-primary/20 bg-surface p-6 sm:p-8">
                  <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                    <div className="space-y-2.5">
                      <Badge tone="terracotta">{honoraryHospital.role}</Badge>
                      <h3 className="font-serif text-2xl text-foreground">
                        {honoraryHospital.organization}, {honoraryHospital.location}
                      </h3>
                      {honoraryHospital.address ? (
                        <p className="flex items-start gap-2 text-sm leading-relaxed text-muted">
                          <MapPin
                            className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                            aria-hidden="true"
                          />
                          <span>{honoraryHospital.address}</span>
                        </p>
                      ) : null}
                    </div>

                    <div className="flex flex-col gap-3 rounded-xl border border-border bg-background/80 p-4 sm:min-w-[300px]">
                      {honoraryHospital.schedule ? (
                        <p className="flex items-start gap-2 text-sm font-medium text-foreground">
                          <Clock
                            className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                            aria-hidden="true"
                          />
                          <span>{honoraryHospital.schedule}</span>
                        </p>
                      ) : null}
                      {honoraryHospital.emergencyPhone ? (
                        <p className="flex items-start gap-2 text-sm text-muted">
                          <Phone
                            className="mt-0.5 h-4 w-4 shrink-0 text-accent-deep"
                            aria-hidden="true"
                          />
                          <span>
                            Emergency &amp; night calls:{" "}
                            <a
                              href={formatTelHref(honoraryHospital.emergencyPhone)}
                              className="font-semibold text-primary hover:underline underline-offset-4"
                            >
                              {honoraryHospital.emergencyPhone}
                            </a>
                          </span>
                        </p>
                      ) : null}
                    </div>
                  </div>
                </div>
              </Reveal>
            ) : null}

            <div className="grid gap-6 md:grid-cols-3 md:items-stretch">
              {hospitalCards.map((hospital, index) => (
                <Reveal
                  key={hospital.organization}
                  delay={index * 0.06}
                  className="flex"
                >
                  <article className="flex h-full w-full flex-col overflow-hidden rounded-2xl border border-border bg-background/60 transition-all duration-300 hover:-translate-y-1 hover:border-primary/35">
                    <ImageSlot
                      src={hospital.imageUrl}
                      aspectRatio="landscape"
                      objectPositionClass="object-[50%_38%]"
                      alt={
                        hospital.imageAlt ||
                        `${hospital.organization} in ${hospital.location}`
                      }
                      placeholderTitle={hospital.organization}
                      placeholderHint={hospital.location}
                      className="rounded-none border-0 border-b border-border/80"
                    />
                    <div className="flex flex-1 flex-col justify-between gap-4 p-6">
                      <div className="space-y-2">
                        <Badge tone="sage">Visiting Consultant</Badge>
                        <h3 className="font-serif text-xl leading-snug text-foreground">
                          {hospital.organization}
                        </h3>
                        {hospital.schedule ? (
                          <p className="flex items-start gap-2 text-sm font-medium text-primary">
                            <Clock
                              className="mt-0.5 h-4 w-4 shrink-0 text-accent-deep"
                              aria-hidden="true"
                            />
                            <span>{hospital.schedule}</span>
                          </p>
                        ) : null}
                        {hospital.emergencyPhone ? (
                          <p className="flex items-start gap-2 text-sm text-muted">
                            <Phone
                              className="mt-0.5 h-4 w-4 shrink-0 text-accent-deep"
                              aria-hidden="true"
                            />
                            <span>
                              Emergency &amp; night contact:{" "}
                              <a
                                href={formatTelHref(hospital.emergencyPhone)}
                                className="font-semibold text-primary hover:underline underline-offset-4"
                              >
                                {hospital.emergencyPhone}
                              </a>
                            </span>
                          </p>
                        ) : null}
                      </div>

                      {hospital.address ? (
                        <p className="flex items-start gap-2 border-t border-border/70 pt-3.5 text-sm leading-relaxed text-muted">
                          <MapPin
                            className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                            aria-hidden="true"
                          />
                          <span>{hospital.address}</span>
                        </p>
                      ) : null}
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </Container>
        </Section>
      ) : null}

      {/* Awards & Leadership */}
      {DOCTOR_PROFILE.awards && DOCTOR_PROFILE.awards.length > 0 ? (
        <Section tone="sage" spacing="default" bordered ariaLabelledBy="awards-heading">
          <Container className="space-y-10">
            <SectionHeading
              headingId="awards-heading"
              eyebrow="Awards & Recognition"
              title="Honoured for excellence and leadership in paediatrics."
              description="Recognition across national medical forums and the Thane Paediatric Association."
            />

            <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
              <div className="flex flex-col gap-4 lg:col-span-8">
                {DOCTOR_PROFILE.awards.map((award, index) => (
                  <Reveal key={award.title} delay={index * 0.05} className="flex flex-1">
                    <div className="flex w-full items-center gap-4 rounded-2xl border border-border bg-surface p-6">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-accent/35 bg-surface text-accent-deep">
                        <Award className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          {award.year ? (
                            <Badge tone="terracotta">{award.year}</Badge>
                          ) : null}
                          <h3 className="font-serif text-xl text-foreground">
                            {award.title}
                          </h3>
                        </div>
                        {award.detail ? (
                          <p className="text-sm leading-relaxed text-muted">
                            {award.detail}
                          </p>
                        ) : null}
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>

              <Reveal delay={0.1} className="flex lg:col-span-4">
                <div className="flex w-full items-center justify-center overflow-hidden rounded-2xl border border-secondary/60 bg-white">
                  <Image
                    src="/images/awards/asia-gcc-award-2026.jpg"
                    alt="Asia GCC Conference and Awards 2026 certificate awarding Most Influential Healthcare Leader Award to Dr. Namish Sawaria"
                    width={1080}
                    height={1547}
                    placeholder="blur"
                    blurDataURL={getBlurDataUrl("/images/awards/asia-gcc-award-2026.jpg")}
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="h-auto w-full"
                  />
                </div>
              </Reveal>
            </div>
          </Container>
        </Section>
      ) : null}

      {/* Charitable Trust & Community Outreach */}
      {DOCTOR_PROFILE.communityWork ? (
        <Section tone="ivory" spacing="default" bordered ariaLabelledBy="community-heading">
          <Container className="space-y-10">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <SectionHeading
                  headingId="community-heading"
                  eyebrow="Community Outreach"
                  title={DOCTOR_PROFILE.communityWork.organization}
                  description={DOCTOR_PROFILE.communityWork.description}
                />
              </div>
              <div className="lg:col-span-5 lg:flex lg:justify-end">
                <Badge tone="forest">
                  {DOCTOR_PROFILE.communityWork.role} &bull; Free Pediatric Camps
                </Badge>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <Reveal>
                <ImageSlot
                  src="/images/community/janseva-camp-1.jpg"
                  aspectRatio="landscape"
                  objectPositionClass="object-[50%_28%]"
                  alt="Dr. Namish Sawaria distributing supplies and interacting with children during a Jan Seva Se Man Seva Charitable Trust outreach camp"
                  placeholderTitle="Jan Seva Charitable Camp"
                  placeholderHint="Community outreach camp"
                />
              </Reveal>
              <Reveal delay={0.06}>
                <ImageSlot
                  src="/images/community/janseva-camp-2.jpg"
                  aspectRatio="landscape"
                  objectPositionClass="object-[50%_28%]"
                  alt="Dr. Namish Sawaria and volunteers conducting a free checkup and distribution drive for underprivileged children"
                  placeholderTitle="Medicine & Aid Distribution"
                  placeholderHint="Community health drive"
                />
              </Reveal>
            </div>

            <div className="space-y-5 border-t border-border/80 pt-10">
              <div className="space-y-1.5">
                <h3 className="font-serif text-2xl text-foreground">
                  Charity Camp at Gurudwara
                </h3>
                <p className="text-sm text-muted">
                  Free health checkups, patient awareness consultations, and
                  essential medicine distribution organized at the Gurudwara.
                </p>
              </div>
              <div className="grid gap-6 md:grid-cols-3">
                <Reveal>
                  <ImageSlot
                    src="/images/community/gurudwara-camp-1.jpg"
                    aspectRatio="landscape"
                    objectPositionClass="object-[50%_22%]"
                    alt="Dr. Namish Sawaria examining a young girl during a free charity health camp at the Gurudwara"
                    placeholderTitle="Pediatric Checkup at Gurudwara"
                    placeholderHint="Gurudwara charity health camp"
                  />
                </Reveal>
                <Reveal delay={0.06}>
                  <ImageSlot
                    src="/images/community/gurudwara-camp-2.jpg"
                    aspectRatio="landscape"
                    objectPositionClass="object-[50%_25%]"
                    alt="Dr. Namish Sawaria with volunteers and community members at the Gurudwara charity camp medicine counter"
                    placeholderTitle="Gurudwara Camp Team & Medicines"
                    placeholderHint="Medical volunteers and supplies"
                  />
                </Reveal>
                <Reveal delay={0.1}>
                  <ImageSlot
                    src="/images/community/gurudwara-camp-3.jpg"
                    aspectRatio="landscape"
                    objectPositionClass="object-[50%_18%]"
                    alt="Dr. Namish Sawaria being felicitated during the charity medical camp at the Gurudwara"
                    placeholderTitle="Community Appreciation at Gurudwara"
                    placeholderHint="Gurudwara charity camp"
                  />
                </Reveal>
              </div>
            </div>
          </Container>
        </Section>
      ) : null}

      {/* Team & Community Events Gallery */}
      <Section tone="white" spacing="default" bordered ariaLabelledBy="gallery-heading">
        <Container className="space-y-12">
          <SectionHeading
            headingId="gallery-heading"
            eyebrow="Team & Community Events"
            title="Care team, Children's Day, and Healthy Baby Contests."
            description="Authentic photographs with clinic staff and doctor colleagues, Children's Day celebrations, and Healthy Baby Contests."
          />

          <div className="space-y-12">
            <div className="space-y-5">
              <h3 className="font-serif text-2xl text-foreground">
                With Staff &amp; Doctor Colleagues
              </h3>
              <div className="grid gap-6 md:grid-cols-2">
                <Reveal>
                  <ImageSlot
                    src="/images/team/clinic-team-1.jpg"
                    aspectRatio="landscape"
                    objectPositionClass="object-[50%_22%]"
                    alt="Dr. Namish Sawaria with clinic staff and colleagues inside the waiting lounge"
                    placeholderTitle="Clinic Staff & Colleagues"
                    placeholderHint="Team gathering at the clinic"
                  />
                </Reveal>
                <Reveal delay={0.06}>
                  <ImageSlot
                    src="/images/team/clinic-team-2.jpg"
                    aspectRatio="landscape"
                    objectPositionClass="object-[50%_22%]"
                    alt="Dr. Namish Sawaria posing with fellow medical professionals and clinic support staff"
                    placeholderTitle="Doctors & Care Team"
                    placeholderHint="Colleagues and team members"
                  />
                </Reveal>
              </div>
            </div>

            <div className="space-y-5 border-t border-border/80 pt-10">
              <h3 className="font-serif text-2xl text-foreground">
                Children&apos;s Day Activities
              </h3>
              <div className="grid gap-6 md:grid-cols-2">
                <Reveal>
                  <ImageSlot
                    src="/images/community/childrens-day-mascot.jpg"
                    aspectRatio="landscape"
                    objectPositionClass="object-[50%_20%]"
                    alt="Children and families celebrating Children's Day at the clinic with Dr. Sawaria and a lion mascot"
                    placeholderTitle="Children's Day Mascot Celebration"
                    placeholderHint="Children's Day at the clinic"
                  />
                </Reveal>
                <Reveal delay={0.06}>
                  <ImageSlot
                    src="/images/community/childrens-day-families.jpg"
                    aspectRatio="landscape"
                    objectPositionClass="object-[50%_20%]"
                    alt="Parents, newborns, and young children with Dr. Sawaria during Children's Day activities at the clinic"
                    placeholderTitle="Children's Day with Families"
                    placeholderHint="Clinic Children's Day gathering"
                  />
                </Reveal>
              </div>
            </div>

            <div className="space-y-5 border-t border-border/80 pt-10">
              <h3 className="font-serif text-2xl text-foreground">
                Healthy Baby Contests at the Clinic
              </h3>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {[
                  {
                    src: "/images/community/healthy-baby-contest-1.jpg",
                    alt: "Young participants and parents celebrating at the clinic Healthy Baby Contest",
                  },
                  {
                    src: "/images/community/healthy-baby-contest-2.jpg",
                    alt: "Dr. Namish Sawaria with families during a Healthy Baby Contest ceremony",
                  },
                  {
                    src: "/images/community/healthy-baby-contest-3.jpg",
                    alt: "Babies and toddlers photographed with proud parents at the clinic Healthy Baby Contest",
                  },
                  {
                    src: "/images/community/healthy-baby-contest-4.jpg",
                    alt: "Families receiving recognition with Dr. Sawaria during a clinic Healthy Baby Contest",
                  },
                  {
                    src: "/images/community/healthy-baby-contest-5.jpg",
                    alt: "Healthy Baby Contest gathering with children and clinic team members",
                  },
                  {
                    src: "/images/community/healthy-baby-contest-6.jpg",
                    alt: "Parents and children smiling alongside Dr. Sawaria at the Healthy Baby Contest",
                  },
                ].map((item, idx) => (
                  <Reveal key={item.src} delay={idx * 0.04}>
                    <ImageSlot
                      src={item.src}
                      aspectRatio="landscape"
                      objectPositionClass="object-[50%_24%]"
                      alt={item.alt}
                      placeholderTitle={`Healthy Baby Contest ${idx + 1}`}
                      placeholderHint="Clinic Healthy Baby Contest"
                    />
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <ParentMediaSection tone="ivory" headingId="about-parent-media-heading" />

      <FinalCTA />
    </>
  );
}
