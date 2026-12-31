import { Calendar, Clock, ExternalLink, MapPin, MessageCircle, Phone } from "lucide-react";
import { Badge } from "@/components/common/Badge";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { Button } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { ImageSlot } from "@/components/common/ImageSlot";
import { JsonLd } from "@/components/common/JsonLd";
import { Reveal } from "@/components/common/Reveal";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import { FinalCTA } from "@/components/home/FinalCTA";
import { CLINIC_LOCATIONS } from "@/lib/clinics";
import { formatTelHref, formatWhatsAppHref } from "@/lib/config";
import {
  buildAllClinicSchemas,
  buildBreadcrumbSchema,
  buildPageMetadata,
} from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Our Clinics in Thane West (Rosa Manhattan & Cosmos Regency)",
  description:
    "Visit Dr. Namish Sawaria's pediatric clinics in Thane West: Rosa Manhattan (Office 1, near Hiranandani Estate) and Cosmos Regency (Shop 16, Waghbil). View timings and directions.",
  path: "/clinics",
});

export default function ClinicsPage() {
  return (
    <>
      <JsonLd
        data={[
          ...buildAllClinicSchemas(),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Our Clinics", path: "/clinics" },
          ]),
        ]}
      />
      <Section
        tone="ivory"
        spacing="default"
        className="bg-gradient-to-br from-background via-[#F5EFE9] to-surface-sage/50"
      >
        <Container className="space-y-8">
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "Our Clinics" }]}
          />

          <SectionHeading
            as="h1"
            size="hero"
            eyebrow="Two Thane West Locations"
            title="Independent clinics near Hiranandani Estate and Waghbil."
            description="Both clinics are run independently with their own consultation schedules. Choose the location and timing that works best for your family, or request an online consultation by appointment."
          />

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {CLINIC_LOCATIONS.map((clinic) => (
              <Button
                key={clinic.id}
                href={`#${clinic.id}`}
                variant="secondary"
                size="sm"
                className="w-full sm:w-auto"
              >
                {clinic.address.building} ({clinic.address.area})
              </Button>
            ))}
          </div>
        </Container>
      </Section>

      {CLINIC_LOCATIONS.map((clinic, index) => {
        const whatsappMessage = `Hello, I would like to inquire about an appointment with Dr. Namish Sawaria at the ${clinic.address.building} (${clinic.address.area}) clinic.`;

        return (
          <Section
            key={clinic.id}
            id={clinic.id}
            tone={index % 2 === 0 ? "white" : "ivory"}
            spacing="default"
            bordered={index % 2 === 0}
            ariaLabelledBy={`clinic-heading-${clinic.id}`}
          >
            <Container className="space-y-8">
              <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-10">
                <Reveal className="flex flex-col justify-between gap-6 lg:col-span-6">
                  <div className="space-y-6">
                    <div className="space-y-3">
                      <Badge tone={clinic.isPrimary ? "terracotta" : "sage"}>
                        {clinic.label}
                      </Badge>
                      <h2
                        id={`clinic-heading-${clinic.id}`}
                        className="font-serif text-3xl leading-tight text-foreground sm:text-4xl"
                      >
                        {clinic.name}
                      </h2>
                    </div>

                    <div className="space-y-5 rounded-2xl border border-border bg-surface p-6 text-sm">
                    <div className="flex items-start gap-3">
                      <MapPin
                        className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      <div className="space-y-1">
                        <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                          Address
                        </p>
                        <p className="leading-relaxed text-foreground">
                          {clinic.formattedAddress}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 border-t border-border/70 pt-4">
                      <Clock
                        className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      <div className="space-y-2">
                        <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                          Consultation Timings
                        </p>
                        <div className="space-y-1">
                          {clinic.timings.map((slot) => (
                            <p key={slot.days} className="text-foreground">
                              <span className="font-medium">{slot.days}:</span>{" "}
                              <span className="text-muted">
                                {slot.sessions.join(" & ")}
                              </span>
                            </p>
                          ))}
                        </div>
                        <p className="text-[13px] text-muted">{clinic.sundayNote}</p>
                      </div>
                    </div>

                    {clinic.phone ? (
                      <div className="flex items-start gap-3 border-t border-border/70 pt-4">
                        <Phone
                          className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                          aria-hidden="true"
                        />
                        <div className="space-y-1">
                          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                            Contact Numbers
                          </p>
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                            <a
                              href={formatTelHref(clinic.phone)}
                              className="font-medium text-primary hover:underline underline-offset-4"
                            >
                              {clinic.phone}
                            </a>
                            {clinic.landline ? (
                              <>
                                <span className="text-secondary" aria-hidden="true">
                                  /
                                </span>
                                <a
                                  href={formatTelHref(clinic.landline)}
                                  className="text-muted hover:text-primary hover:underline underline-offset-4"
                                >
                                  {clinic.landline}
                                </a>
                              </>
                            ) : null}
                          </div>
                        </div>
                      </div>
                    ) : null}
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                    <Button
                      href={`/contact?clinic=${clinic.id}#appointment-inquiry`}
                      className="w-full sm:w-auto"
                      leftIcon={<Calendar className="h-4 w-4" aria-hidden="true" />}
                    >
                      Request Appointment Here
                    </Button>

                    {clinic.whatsappNumber ? (
                      <Button
                        href={formatWhatsAppHref(
                          clinic.whatsappNumber,
                          whatsappMessage
                        )}
                        external
                        variant="secondary"
                        className="w-full sm:w-auto"
                        leftIcon={
                          <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        }
                      >
                        WhatsApp Inquiry
                      </Button>
                    ) : null}

                    {clinic.googleMapsUrl ? (
                      <Button
                        href={clinic.googleMapsUrl}
                        external
                        variant="outline"
                        className="w-full sm:w-auto"
                        rightIcon={
                          <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        }
                      >
                        Google Maps Directions
                      </Button>
                    ) : null}
                  </div>
                </Reveal>

                <Reveal delay={0.08} className="flex lg:col-span-6">
                  {clinic.googleMapsEmbedUrl ? (
                    <div className="min-h-[340px] w-full overflow-hidden rounded-2xl border border-border bg-surface lg:min-h-full">
                      <iframe
                        title={`Map for ${clinic.name}`}
                        src={clinic.googleMapsEmbedUrl}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        className="h-full min-h-[340px] w-full border-0"
                      />
                    </div>
                  ) : (
                    <ImageSlot
                      src={clinic.imageUrl}
                      aspectRatio="landscape"
                      className="w-full lg:aspect-auto lg:h-full"
                      alt={
                        clinic.imageAlt ||
                        `Photograph of ${clinic.name}`
                      }
                      placeholderTitle={`${clinic.address.building} Clinic Photo`}
                      placeholderHint={clinic.name}
                    />
                  )}
                </Reveal>
              </div>

              {clinic.gallery && clinic.gallery.length > 0 ? (
                <div className="grid grid-cols-2 gap-4 border-t border-border/70 pt-8 md:grid-cols-4">
                  {clinic.gallery.map((photo, pIdx) => (
                    <Reveal key={photo.src} delay={pIdx * 0.04}>
                      <ImageSlot
                        src={photo.src}
                        aspectRatio="square"
                        objectPositionClass={
                          photo.objectPositionClass || "object-center"
                        }
                        alt={photo.alt}
                        placeholderTitle={photo.title}
                        placeholderHint={clinic.name}
                      />
                    </Reveal>
                  ))}
                </div>
              ) : null}
            </Container>
          </Section>
        );
      })}

      <FinalCTA />
    </>
  );
}
