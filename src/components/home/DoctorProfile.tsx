import { ArrowRight, Award, Building, GraduationCap, HeartHandshake, Stethoscope } from "lucide-react";
import { Badge } from "@/components/common/Badge";
import { Button } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { ImageSlot } from "@/components/common/ImageSlot";
import { Reveal } from "@/components/common/Reveal";
import { Section } from "@/components/common/Section";
import { DisplayHeading, Eyebrow, LeadText } from "@/components/common/Typography";
import { DOCTOR_PROFILE } from "@/lib/doctor";

/**
 * Editorial homepage section introducing Dr. Namish Sawaria's verified credentials and background.
 */
export function DoctorProfile() {
  const currentAffiliations = DOCTOR_PROFILE.affiliations.filter(
    (affiliation) => affiliation.status === "current"
  );

  return (
    <Section tone="sage" spacing="default" bordered ariaLabelledBy="doctor-profile-heading">
      <Container>
        <div className="grid gap-10 overflow-x-clip lg:grid-cols-12 lg:items-stretch lg:gap-12">
          <Reveal direction="left" className="flex lg:col-span-5">
            <ImageSlot
              src="/images/doctor/dr-namish-sawaria-meet.jpg"
              aspectRatio="portrait"
              objectPositionClass="object-[49%_40%]"
              imageClassName="scale-[1.55] origin-[49%_40%] group-hover:scale-[1.59]"
              className="w-full lg:aspect-auto lg:h-full"
              alt="Portrait of Dr. Namish Sawaria, Senior Consultant Pediatrician in Thane"
              placeholderTitle={DOCTOR_PROFILE.fullName}
              placeholderHint="Portrait of Dr. Namish Sawaria"
            />
          </Reveal>

          <Reveal direction="right" delay={0.1} className="flex flex-col justify-between gap-5 lg:col-span-7">
            <div className="space-y-3">
              <Eyebrow>Meet the Doctor</Eyebrow>
              <DisplayHeading id="doctor-profile-heading" as="h2" size="section">
                {DOCTOR_PROFILE.fullName}
              </DisplayHeading>
              <div className="flex flex-wrap gap-2 pt-1">
                <Badge tone="forest">{DOCTOR_PROFILE.title}</Badge>
                <Badge tone="terracotta">{DOCTOR_PROFILE.experienceLabel}</Badge>
              </div>
            </div>

            <LeadText tone="default">{DOCTOR_PROFILE.biography[0]}</LeadText>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2 rounded-2xl border border-border bg-surface p-5">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
                  <GraduationCap className="h-4 w-4 text-accent" aria-hidden="true" />
                  <span>Qualifications</span>
                </div>
                <ul className="space-y-1 text-sm text-foreground">
                  {DOCTOR_PROFILE.qualifications.map((qual) => (
                    <li key={qual.degree}>
                      <span className="font-medium">{qual.degree}</span>
                    </li>
                  ))}
                  <li className="pt-0.5 text-[13px] text-muted">
                    G.S. Medical College &amp; KEM Hospital, Mumbai
                  </li>
                </ul>
              </div>

              <div className="space-y-2 rounded-2xl border border-border bg-surface p-5">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
                  <Stethoscope className="h-4 w-4 text-accent" aria-hidden="true" />
                  <span>Specializations</span>
                </div>
                <ul className="space-y-1 text-sm text-foreground">
                  {DOCTOR_PROFILE.coreSpecializations.map((spec) => (
                    <li key={spec}>{spec}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-2.5 text-sm text-muted">
              <div className="flex items-start gap-2.5">
                <Building className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <p>
                  {currentAffiliations.map((aff, index) => (
                    <span key={aff.organization}>
                      {index === 0
                        ? `${aff.role} at `
                        : index === 1
                          ? ", and Visiting Consultant at "
                          : index === currentAffiliations.length - 1
                            ? ", and "
                            : ", "}
                      <span className="font-medium text-foreground">
                        {aff.organization}, {aff.location}
                      </span>
                      {aff.schedule
                        ? ` (${aff.schedule.replace(/[()]/g, "")}${
                            aff.emergencyPhone
                              ? `; emergency & night calls: ${aff.emergencyPhone}`
                              : ""
                          })`
                        : ""}
                    </span>
                  ))}
                  .
                </p>
              </div>
              <div className="flex items-start gap-2.5">
                <Award className="mt-0.5 h-4 w-4 shrink-0 text-accent-deep" aria-hidden="true" />
                <p>
                  Recipient of the{" "}
                  <span className="font-medium text-foreground">
                    Asia GCC Healthcare Leader Award (2026)
                  </span>{" "}
                  and{" "}
                  <span className="font-medium text-foreground">
                    Golden Aim Award for Excellence in Paediatrics (2022)
                  </span>
                  .
                </p>
              </div>
              {DOCTOR_PROFILE.communityWork ? (
                <div className="flex items-start gap-2.5">
                  <HeartHandshake
                    className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <p>
                    Founder of{" "}
                    <span className="font-medium text-foreground">
                      {DOCTOR_PROFILE.communityWork.organization}
                    </span>
                    , organizing regular free checkup camps and medicine
                    distribution for underprivileged children.
                  </p>
                </div>
              ) : null}
            </div>

            <div className="pt-1">
              <Button
                href="/about"
                rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              >
                Meet Your Doctor
              </Button>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
