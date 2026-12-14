"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Phone,
  RotateCcw,
} from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { Button } from "@/components/common/Button";
import { CLINIC_LOCATIONS, getClinicById } from "@/lib/clinics";
import { formatTelHref, formatWhatsAppHref, SITE_CONFIG } from "@/lib/config";
import type { ClinicId } from "@/lib/types";
import {
  appointmentInquirySchema,
  type AppointmentInquiryValues,
  PREFERRED_TIME_SLOTS,
} from "@/lib/validation";

function isClinicId(value: string | null): value is ClinicId {
  return value === "rosa-manhattan" || value === "cosmos-regency";
}

/**
 * Appointment inquiry form with Zod validation, explicit clinic selection,
 * and pre-formatted WhatsApp handoff. Never claims confirmed booking status.
 */
export function AppointmentForm() {
  const searchParams = useSearchParams();
  const clinicParam = searchParams.get("clinic");
  const initialClinic: ClinicId = isClinicId(clinicParam)
    ? clinicParam
    : "rosa-manhattan";

  const [submittedData, setSubmittedData] =
    useState<AppointmentInquiryValues | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<AppointmentInquiryValues>({
    resolver: zodResolver(appointmentInquirySchema),
    defaultValues: {
      parentName: "",
      phone: "",
      childAge: "",
      preferredClinic: initialClinic,
      preferredDate: "",
      preferredTime: PREFERRED_TIME_SLOTS[0],
      message: "",
    },
  });

  useEffect(() => {
    if (isClinicId(clinicParam)) {
      setValue("preferredClinic", clinicParam);
    }
  }, [clinicParam, setValue]);

  const selectedClinicId =
    useWatch({
      control,
      name: "preferredClinic",
    }) ?? initialClinic;
  const selectedClinic = getClinicById(selectedClinicId);

  const onSubmit = (data: AppointmentInquiryValues) => {
    setSubmittedData(data);
  };

  if (submittedData) {
    const clinic = getClinicById(submittedData.preferredClinic);
    const lines = [
      "Hello, I would like to submit an appointment inquiry for Dr. Namish Sawaria.",
      `Clinic: ${clinic.name}`,
      `Parent/Guardian: ${submittedData.parentName}`,
      `Contact Number: ${submittedData.phone}`,
      submittedData.childAge ? `Child's Age: ${submittedData.childAge}` : null,
      `Preferred Date: ${submittedData.preferredDate}`,
      `Preferred Session: ${submittedData.preferredTime}`,
      submittedData.message ? `Note: ${submittedData.message}` : null,
    ].filter(Boolean);

    const whatsappHref = formatWhatsAppHref(
      clinic.whatsappNumber || SITE_CONFIG.contact.whatsappNumber,
      lines.join("\n")
    );

    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-secondary bg-surface p-6 sm:p-8 space-y-6"
      >
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
            <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              Inquiry Prepared — Pending Clinic Confirmation
            </p>
            <h3 className="font-serif text-2xl text-foreground">
              Send your inquiry to {clinic.address.building}
            </h3>
            <p className="text-sm leading-relaxed text-muted">
              This is an appointment inquiry, not a confirmed booking. Please
              send the prepared message on WhatsApp or call the clinic directly
              to confirm slot availability.
            </p>
          </div>
        </div>

        <dl className="grid gap-3 rounded-xl border border-border bg-background p-4 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-xs text-muted">Selected Clinic</dt>
            <dd className="font-medium text-foreground">{clinic.name}</dd>
          </div>
          <div>
            <dt className="text-xs text-muted">Parent / Guardian</dt>
            <dd className="font-medium text-foreground">
              {submittedData.parentName}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted">Contact Number</dt>
            <dd className="font-medium text-foreground">
              {submittedData.phone}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted">Preferred Date &amp; Session</dt>
            <dd className="font-medium text-foreground">
              {submittedData.preferredDate} &bull; {submittedData.preferredTime}
            </dd>
          </div>
        </dl>

        <div className="flex flex-wrap items-center gap-3">
          <Button
            href={whatsappHref}
            external
            size="lg"
            leftIcon={<MessageCircle className="h-4 w-4" aria-hidden="true" />}
          >
            Send Inquiry via WhatsApp
          </Button>
          <Button
            href={formatTelHref(
              clinic.phone || SITE_CONFIG.contact.primaryPhone
            )}
            variant="secondary"
            size="lg"
            leftIcon={<Phone className="h-4 w-4" aria-hidden="true" />}
          >
            Call {clinic.phone || SITE_CONFIG.contact.primaryPhone}
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => {
              setSubmittedData(null);
              reset({
                ...submittedData,
              });
            }}
            leftIcon={<RotateCcw className="h-4 w-4" aria-hidden="true" />}
          >
            Edit Inquiry
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-2xl border border-border bg-surface p-6 sm:p-8 space-y-6"
    >
      <div className="space-y-1.5 border-b border-border/80 pb-4">
        <h2 className="font-serif text-2xl text-foreground sm:text-3xl">
          Appointment Inquiry
        </h2>
        <p className="text-sm text-muted">
          Submit your preferred clinic and timing below. Our team will confirm
          availability with you directly.
        </p>
      </div>

      {/* Explicit Clinic Selector */}
      <fieldset className="space-y-2.5">
        <legend className="text-sm font-medium text-foreground">
          Select Preferred Clinic <span className="text-accent">*</span>
        </legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {CLINIC_LOCATIONS.map((clinic) => {
            const isSelected = selectedClinicId === clinic.id;
            return (
              <label
                key={clinic.id}
                className={`flex cursor-pointer flex-col gap-1 rounded-xl border p-4 transition-colors ${
                  isSelected
                    ? "border-primary bg-primary/5"
                    : "border-border bg-background/60 hover:border-secondary"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-medium text-sm text-foreground">
                    {clinic.address.building}
                  </span>
                  <input
                    type="radio"
                    value={clinic.id}
                    {...register("preferredClinic")}
                    className="h-4 w-4 accent-[#234B43]"
                  />
                </div>
                <span className="text-xs text-muted">
                  {clinic.address.unit}, {clinic.address.area}
                </span>
              </label>
            );
          })}
        </div>
        {errors.preferredClinic ? (
          <p className="flex items-center gap-1.5 text-xs text-red-700" role="alert">
            <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{errors.preferredClinic.message}</span>
          </p>
        ) : null}
      </fieldset>

      {/* Selected Clinic Reminder */}
      <div className="flex items-start gap-2.5 rounded-xl border border-border/80 bg-background px-4 py-3 text-xs text-muted">
        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
        <div>
          <span className="font-medium text-foreground">
            {selectedClinic.name}:
          </span>{" "}
          {selectedClinic.timings
            .map((t) => `${t.days} (${t.sessions.join(" & ")})`)
            .join(" | ")}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {/* Parent / Guardian Name */}
        <div className="space-y-1.5">
          <label
            htmlFor="parentName"
            className="block text-sm font-medium text-foreground"
          >
            Parent / Guardian Name <span className="text-accent">*</span>
          </label>
          <input
            id="parentName"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            aria-invalid={Boolean(errors.parentName)}
            {...register("parentName")}
            className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted/70 focus:border-primary focus:bg-surface focus:outline-none"
          />
          {errors.parentName ? (
            <p className="text-xs text-red-700" role="alert">
              {errors.parentName.message}
            </p>
          ) : null}
        </div>

        {/* Contact Number */}
        <div className="space-y-1.5">
          <label
            htmlFor="phone"
            className="block text-sm font-medium text-foreground"
          >
            Contact Number <span className="text-accent">*</span>
          </label>
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+91 98XXXXXXXX"
            aria-invalid={Boolean(errors.phone)}
            {...register("phone")}
            className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted/70 focus:border-primary focus:bg-surface focus:outline-none"
          />
          {errors.phone ? (
            <p className="text-xs text-red-700" role="alert">
              {errors.phone.message}
            </p>
          ) : null}
        </div>

        {/* Child's Age (Optional) */}
        <div className="space-y-1.5">
          <label
            htmlFor="childAge"
            className="block text-sm font-medium text-foreground"
          >
            Child&apos;s Age <span className="text-xs text-muted">(Optional)</span>
          </label>
          <input
            id="childAge"
            type="text"
            placeholder="e.g. 6 months, 3 years"
            aria-invalid={Boolean(errors.childAge)}
            {...register("childAge")}
            className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted/70 focus:border-primary focus:bg-surface focus:outline-none"
          />
          {errors.childAge ? (
            <p className="text-xs text-red-700" role="alert">
              {errors.childAge.message}
            </p>
          ) : null}
        </div>

        {/* Preferred Date */}
        <div className="space-y-1.5">
          <label
            htmlFor="preferredDate"
            className="block text-sm font-medium text-foreground"
          >
            Preferred Date <span className="text-accent">*</span>
          </label>
          <input
            id="preferredDate"
            type="date"
            aria-invalid={Boolean(errors.preferredDate)}
            {...register("preferredDate")}
            className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground focus:border-primary focus:bg-surface focus:outline-none"
          />
          {errors.preferredDate ? (
            <p className="text-xs text-red-700" role="alert">
              {errors.preferredDate.message}
            </p>
          ) : null}
        </div>
      </div>

      {/* Preferred Time Session */}
      <div className="space-y-1.5">
        <label
          htmlFor="preferredTime"
          className="block text-sm font-medium text-foreground"
        >
          Preferred Session <span className="text-accent">*</span>
        </label>
        <select
          id="preferredTime"
          aria-invalid={Boolean(errors.preferredTime)}
          {...register("preferredTime")}
          className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground focus:border-primary focus:bg-surface focus:outline-none"
        >
          {PREFERRED_TIME_SLOTS.map((slot) => (
            <option key={slot} value={slot}>
              {slot}
            </option>
          ))}
        </select>
        {errors.preferredTime ? (
          <p className="text-xs text-red-700" role="alert">
            {errors.preferredTime.message}
          </p>
        ) : null}
      </div>

      {/* Optional Message */}
      <div className="space-y-1.5">
        <label
          htmlFor="message"
          className="block text-sm font-medium text-foreground"
        >
          Reason for Visit / Note{" "}
          <span className="text-xs text-muted">(Optional)</span>
        </label>
        <textarea
          id="message"
          rows={3}
          placeholder="e.g. Routine vaccination check or follow-up visit. Please do not share sensitive medical records."
          aria-invalid={Boolean(errors.message)}
          {...register("message")}
          className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted/70 focus:border-primary focus:bg-surface focus:outline-none"
        />
        {errors.message ? (
          <p className="text-xs text-red-700" role="alert">
            {errors.message.message}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-3 border-t border-border/80 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted">
          Note: Submitting prepares an inquiry — slots are confirmed directly by
          the clinic team.
        </p>
        <Button
          type="submit"
          size="lg"
          disabled={isSubmitting}
          leftIcon={<Calendar className="h-4 w-4" aria-hidden="true" />}
        >
          Prepare Appointment Inquiry
        </Button>
      </div>
    </form>
  );
}
