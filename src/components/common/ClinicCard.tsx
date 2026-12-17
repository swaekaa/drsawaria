import { Calendar, Clock, ExternalLink, MapPin, MessageCircle, Phone } from "lucide-react";
import Link from "next/link";
import { formatTelHref, formatWhatsAppHref } from "@/lib/config";
import type { ClinicLocation } from "@/lib/types";
import { Badge } from "./Badge";
import { Button } from "./Button";

interface ClinicCardProps {
  clinic: ClinicLocation;
  showClinicDetailsLink?: boolean;
}

/**
 * Independent clinic location card displaying verified address, timings, and contact actions.
 */
export function ClinicCard({
  clinic,
  showClinicDetailsLink = true,
}: ClinicCardProps) {
  const whatsappMessage = `Hello, I would like to inquire about an appointment with Dr. Namish Sawaria at the ${clinic.address.building} (${clinic.address.area}) clinic.`;

  return (
    <article className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-primary/35">
      <div>
        <div
          className={`flex flex-wrap items-center justify-between gap-2 border-b border-border/80 px-6 py-4 sm:px-8 ${
            clinic.isPrimary ? "bg-surface-warm/70" : "bg-surface-sage/70"
          }`}
        >
          <Badge tone={clinic.isPrimary ? "terracotta" : "sage"}>
            {clinic.label}
          </Badge>
          {showClinicDetailsLink ? (
            <Link
              href={`/clinics#${clinic.id}`}
              className="text-xs font-medium text-primary underline decoration-secondary underline-offset-4 hover:decoration-primary"
            >
              Clinic details
            </Link>
          ) : null}
        </div>

        <div className="space-y-5 p-6 sm:p-8">
          <h3 className="font-serif text-2xl leading-snug text-foreground">
            {clinic.name}
          </h3>

          <div className="space-y-4 border-t border-border/80 pt-4 text-sm">
            <div className="flex items-start gap-3">
              <MapPin
                className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              <p className="leading-relaxed text-foreground">
                {clinic.formattedAddress}
              </p>
            </div>

            <div className="flex items-start gap-3">
              <Clock
                className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              <div className="space-y-1.5">
                {clinic.timings.map((slot) => (
                  <div key={slot.days} className="text-foreground">
                    <span className="font-medium">{slot.days}:</span>{" "}
                    <span className="text-muted">
                      {slot.sessions.join(" & ")}
                    </span>
                  </div>
                ))}
                <p className="text-[13px] text-muted">{clinic.sundayNote}</p>
              </div>
            </div>

            {clinic.phone ? (
              <div className="flex items-start gap-3">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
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
            ) : null}
          </div>
        </div>
      </div>

      <div className="mx-6 mb-6 flex flex-col gap-3 border-t border-border/80 pt-5 sm:mx-8 sm:mb-8 sm:flex-row sm:flex-wrap">
        <Button
          href={`/contact?clinic=${clinic.id}#appointment-inquiry`}
          size="sm"
          className="w-full sm:w-auto"
          leftIcon={<Calendar className="h-4 w-4" aria-hidden="true" />}
        >
          Request Appointment
        </Button>

        {clinic.whatsappNumber ? (
          <Button
            href={formatWhatsAppHref(clinic.whatsappNumber, whatsappMessage)}
            external
            variant="secondary"
            size="sm"
            className="w-full sm:w-auto"
            leftIcon={<MessageCircle className="h-4 w-4" aria-hidden="true" />}
          >
            WhatsApp
          </Button>
        ) : null}

        {clinic.googleMapsUrl ? (
          <Button
            href={clinic.googleMapsUrl}
            external
            variant="ghost"
            size="sm"
            className="w-full sm:w-auto"
            rightIcon={<ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />}
          >
            Directions
          </Button>
        ) : null}
      </div>
    </article>
  );
}
