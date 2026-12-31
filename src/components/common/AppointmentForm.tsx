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
import { useEffect, useState, useSyncExternalStore } from "react";
import { useForm, useWatch } from "react-hook-form";
import { Button } from "@/components/common/Button";
import { CLINIC_LOCATIONS, getClinicById } from "@/lib/clinics";
import { formatTelHref, SITE_CONFIG } from "@/lib/config";
import type { ClinicId } from "@/lib/types";
import {
  appointmentInquirySchema,
  type AppointmentInquiryValues,
  CLINIC_SESSION_SLOTS,
} from "@/lib/validation";

function isClinicId(value: string | null): value is ClinicId {
  return value === "rosa-manhattan" || value === "cosmos-regency";
}

interface InquirySuccessState {
  values: AppointmentInquiryValues;
  referenceId: string;
  whatsappUrl: string;
}

const emptySubscribe = () => () => {};

function getTodayIsoDate() {
  return new Date().toISOString().split("T")[0];
}

function getServerTodayPlaceholder() {
  return undefined;
}

const FIELD_CLASSES =
  "h-[46px] w-full rounded-xl border border-border bg-background px-4 text-sm text-foreground placeholder:text-[#5A6760] focus:border-primary focus:bg-surface focus:outline-none";

/**
 * Appointment inquiry form with Zod validation, three grouped fieldsets,
 * 46px touch-friendly inputs, server validation via /api/inquiries,
 * and pre-formatted WhatsApp handoff. Never claims confirmed booking status.
 */
export function AppointmentForm() {
  const searchParams = useSearchParams();
  const clinicParam = searchParams.get("clinic");
  const initialClinic: ClinicId = isClinicId(clinicParam)
    ? clinicParam
    : "rosa-manhattan";

  const todayMin = useSyncExternalStore(
    emptySubscribe,
    getTodayIsoDate,
    getServerTodayPlaceholder
  );
  const [serverError, setServerError] = useState<string | null>(null);
  const [submittedState, setSubmittedState] =
    useState<InquirySuccessState | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    setError,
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
      preferredTime: CLINIC_SESSION_SLOTS[initialClinic][0],
      message: "",
    },
  });

  useEffect(() => {
    if (isClinicId(clinicParam)) {
      setValue("preferredClinic", clinicParam);
      setValue("preferredTime", CLINIC_SESSION_SLOTS[clinicParam][0]);
    }
  }, [clinicParam, setValue]);

  const selectedClinicId =
    useWatch({
      control,
      name: "preferredClinic",
    }) ?? initialClinic;
  const selectedClinic = getClinicById(selectedClinicId);
  const availableSessionSlots = CLINIC_SESSION_SLOTS[selectedClinicId];

  const onSubmit = async (data: AppointmentInquiryValues) => {
    setServerError(null);
    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const payload = (await response.json()) as {
        error?: string;
        fieldErrors?: Partial<Record<keyof AppointmentInquiryValues, string[]>>;
        referenceId?: string;
        whatsappUrl?: string;
      };

      if (!response.ok) {
        if (payload.fieldErrors) {
          for (const [field, messages] of Object.entries(
            payload.fieldErrors
          )) {
            const firstMessage = messages?.[0];
            if (firstMessage) {
              setError(field as keyof AppointmentInquiryValues, {
                message: firstMessage,
              });
            }
          }
        }
        setServerError(
          payload.error || "Unable to prepare your inquiry. Please try again."
        );
        return;
      }

      if (!payload.referenceId || !payload.whatsappUrl) {
        setServerError(
          "Unexpected server response. Please try calling the clinic."
        );
        return;
      }

      setSubmittedState({
        values: data,
        referenceId: payload.referenceId,
        whatsappUrl: payload.whatsappUrl,
      });
    } catch {
      setServerError(
        `Network error while preparing your inquiry. Please call ${SITE_CONFIG.contact.primaryPhone} directly.`
      );
    }
  };

  if (submittedState) {
    const clinic = getClinicById(submittedState.values.preferredClinic);

    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-secondary bg-surface p-6 sm:p-8 space-y-6"
      >
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-surface-sage text-primary">
            <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent-deep">
              Inquiry Ready ({submittedState.referenceId}) &bull; Pending Clinic Confirmation
            </p>
            <h3 className="font-serif text-2xl text-foreground">
              Complete your inquiry for {clinic.address.building}
            </h3>
            <p className="text-sm leading-relaxed text-muted">
              This is an appointment inquiry, not a confirmed booking. Send the
              prepared message via WhatsApp or call the clinic directly so our
              team can confirm slot availability.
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
              {submittedState.values.parentName}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted">Contact Number</dt>
            <dd className="font-medium text-foreground">
              {submittedState.values.phone}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted">Preferred Date &amp; Session</dt>
            <dd className="font-medium text-foreground">
              {submittedState.values.preferredDate} &bull;{" "}
              {submittedState.values.preferredTime}
            </dd>
          </div>
        </dl>

        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <Button
            href={submittedState.whatsappUrl}
            external
            size="sm"
            className="w-full sm:w-auto"
            leftIcon={<MessageCircle className="h-4 w-4" aria-hidden="true" />}
          >
            Send Inquiry via WhatsApp
          </Button>
          <Button
            href={formatTelHref(
              clinic.phone || SITE_CONFIG.contact.primaryPhone
            )}
            variant="secondary"
            size="sm"
            className="w-full sm:w-auto"
            leftIcon={<Phone className="h-4 w-4" aria-hidden="true" />}
          >
            Call {clinic.phone || SITE_CONFIG.contact.primaryPhone}
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="w-full sm:w-auto"
            onClick={() => {
              const prevValues = submittedState.values;
              setSubmittedState(null);
              reset(prevValues);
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
      className="rounded-2xl border border-border bg-surface p-6 sm:p-8 space-y-7"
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

      {serverError ? (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{serverError}</span>
        </div>
      ) : null}

      {/* Block 1: Clinic Selection */}
      <fieldset className="space-y-3">
        <legend className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-deep">
          1. Select Preferred Clinic <span aria-hidden="true">*</span>
        </legend>

        <div className="grid gap-3 sm:grid-cols-2">
          {CLINIC_LOCATIONS.map((clinic) => {
            const isSelected = selectedClinicId === clinic.id;
            return (
              <label
                key={clinic.id}
                className={`flex min-h-[56px] cursor-pointer flex-col justify-center gap-1 rounded-xl border px-4 py-3 transition-colors ${
                  isSelected
                    ? "border-primary bg-surface-sage/70"
                    : "border-border bg-background/60 hover:border-secondary"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-medium text-foreground">
                    {clinic.address.building}
                  </span>
                  <input
                    type="radio"
                    value={clinic.id}
                    {...register("preferredClinic", {
                      onChange: (event) => {
                        const nextClinic = event.target.value;
                        if (isClinicId(nextClinic)) {
                          setValue(
                            "preferredTime",
                            CLINIC_SESSION_SLOTS[nextClinic][0],
                            { shouldValidate: true }
                          );
                        }
                      },
                    })}
                    className="h-4 w-4 accent-[#234B43]"
                  />
                </div>
                <span className="text-[13px] text-[#5A6760]">
                  {clinic.address.unit}, {clinic.address.area}
                </span>
              </label>
            );
          })}
        </div>

        {errors.preferredClinic ? (
          <p className="flex items-center gap-1.5 text-[13px] text-red-700" role="alert">
            <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{errors.preferredClinic.message}</span>
          </p>
        ) : null}

        <div className="flex items-start gap-2.5 rounded-xl border border-border/80 bg-background px-4 py-3 text-[13px] text-[#5A6760]">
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
      </fieldset>

      {/* Block 2: Parent & Child Details */}
      <fieldset className="space-y-4 border-t border-border/80 pt-6">
        <legend className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-deep">
          2. Parent &amp; Child Details
        </legend>

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label
              htmlFor="parentName"
              className="block text-sm font-medium text-foreground"
            >
              Parent / Guardian Name <span className="text-accent-deep">*</span>
            </label>
            <input
              id="parentName"
              type="text"
              autoComplete="name"
              placeholder="e.g. Rohan Sharma"
              aria-describedby="parentName-hint"
              aria-invalid={Boolean(errors.parentName)}
              {...register("parentName")}
              className={FIELD_CLASSES}
            />
            <p id="parentName-hint" className="text-[13px] text-[#5A6760]">
              Full name of parent or accompanying guardian.
            </p>
            {errors.parentName ? (
              <p className="text-[13px] text-red-700" role="alert">
                {errors.parentName.message}
              </p>
            ) : null}
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="phone"
              className="block text-sm font-medium text-foreground"
            >
              Contact Number <span className="text-accent-deep">*</span>
            </label>
            <input
              id="phone"
              type="tel"
              autoComplete="tel"
              placeholder="+91 9820012345"
              aria-describedby="phone-hint"
              aria-invalid={Boolean(errors.phone)}
              {...register("phone")}
              className={FIELD_CLASSES}
            />
            <p id="phone-hint" className="text-[13px] text-[#5A6760]">
              10-digit Indian mobile number or 022 landline.
            </p>
            {errors.phone ? (
              <p className="text-[13px] text-red-700" role="alert">
                {errors.phone.message}
              </p>
            ) : null}
          </div>
        </div>

        <div className="space-y-1.5 sm:max-w-xs">
          <label
            htmlFor="childAge"
            className="block text-sm font-medium text-foreground"
          >
            Child&apos;s Age{" "}
            <span className="text-[13px] font-normal text-[#5A6760]">
              (Optional)
            </span>
          </label>
          <input
            id="childAge"
            type="text"
            placeholder="e.g. 6 months, 3 years"
            aria-describedby="childAge-hint"
            aria-invalid={Boolean(errors.childAge)}
            {...register("childAge")}
            className={FIELD_CLASSES}
          />
          <p id="childAge-hint" className="text-[13px] text-[#5A6760]">
            Include months or years to help us prepare.
          </p>
          {errors.childAge ? (
            <p className="text-[13px] text-red-700" role="alert">
              {errors.childAge.message}
            </p>
          ) : null}
        </div>
      </fieldset>

      {/* Block 3: Preferred Schedule & Note */}
      <fieldset className="space-y-4 border-t border-border/80 pt-6">
        <legend className="text-xs font-semibold uppercase tracking-[0.12em] text-accent-deep">
          3. Preferred Schedule &amp; Note
        </legend>

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label
              htmlFor="preferredDate"
              className="block text-sm font-medium text-foreground"
            >
              Preferred Date <span className="text-accent-deep">*</span>
            </label>
            <input
              id="preferredDate"
              type="date"
              min={todayMin}
              aria-describedby="preferredDate-hint"
              aria-invalid={Boolean(errors.preferredDate)}
              {...register("preferredDate")}
              className={FIELD_CLASSES}
            />
            <p id="preferredDate-hint" className="text-[13px] text-[#5A6760]">
              Choose today or an upcoming consultation date.
            </p>
            {errors.preferredDate ? (
              <p className="text-[13px] text-red-700" role="alert">
                {errors.preferredDate.message}
              </p>
            ) : null}
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="preferredTime"
              className="block text-sm font-medium text-foreground"
            >
              Preferred Session <span className="text-accent-deep">*</span>
            </label>
            <select
              id="preferredTime"
              aria-describedby="preferredTime-hint"
              aria-invalid={Boolean(errors.preferredTime)}
              {...register("preferredTime")}
              className={`${FIELD_CLASSES} pr-9`}
            >
              {availableSessionSlots.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
            <p id="preferredTime-hint" className="text-[13px] text-[#5A6760]">
              Sessions shown match {selectedClinic.address.building}&apos;s timings.
            </p>
            {errors.preferredTime ? (
              <p className="text-[13px] text-red-700" role="alert">
                {errors.preferredTime.message}
              </p>
            ) : null}
          </div>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="message"
            className="block text-sm font-medium text-foreground"
          >
            Reason for Visit / Note{" "}
            <span className="text-[13px] font-normal text-[#5A6760]">
              (Optional)
            </span>
          </label>
          <textarea
            id="message"
            rows={3}
            placeholder="e.g. Routine vaccination check or follow-up visit"
            aria-describedby="message-hint"
            aria-invalid={Boolean(errors.message)}
            {...register("message")}
            className="min-h-[96px] w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-[#5A6760] focus:border-primary focus:bg-surface focus:outline-none"
          />
          <p id="message-hint" className="text-[13px] text-[#5A6760]">
            Keep notes brief and avoid sharing sensitive medical records.
          </p>
          {errors.message ? (
            <p className="text-[13px] text-red-700" role="alert">
              {errors.message.message}
            </p>
          ) : null}
        </div>
      </fieldset>

      <div className="flex flex-col gap-3 border-t border-border/80 pt-5">
        <p className="text-[13px] text-[#5A6760]">
          Note: Submitting prepares an inquiry only. Appointment slots are
          confirmed directly by the clinic team.
        </p>
        <Button
          type="submit"
          size="form"
          disabled={isSubmitting}
          className="w-full sm:w-auto sm:self-start"
          leftIcon={<Calendar className="h-4 w-4" aria-hidden="true" />}
        >
          {isSubmitting ? "Submitting..." : "Request Appointment"}
        </Button>
      </div>
    </form>
  );
}
