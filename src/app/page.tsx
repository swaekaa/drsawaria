import { CLINIC_LOCATIONS } from "@/lib/clinics";
import { SITE_CONFIG } from "@/lib/config";
import { DOCTOR_PROFILE } from "@/lib/doctor";

export default function Home() {
  return (
    <main className="flex-1 section-spacing">
      <div className="layout-container space-y-12">
        <header className="max-w-3xl space-y-4 border-b border-border pb-8">
          <p className="eyebrow-label">Project Initialization</p>
          <h1 className="heading-hero">{SITE_CONFIG.brandName}</h1>
          <p className="text-lg text-muted">
            {DOCTOR_PROFILE.fullName} — {DOCTOR_PROFILE.title} (
            {DOCTOR_PROFILE.experienceLabel})
          </p>
          <p className="text-sm text-muted">
            {SITE_CONFIG.tagline}. Foundation setup is active and ready for
            Phase 3 design system and page implementation.
          </p>
        </header>

        <section aria-labelledby="clinics-preview-heading" className="space-y-6">
          <h2 id="clinics-preview-heading" className="heading-card">
            Configured Clinic Locations
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            {CLINIC_LOCATIONS.map((clinic) => (
              <article
                key={clinic.id}
                className="rounded-2xl border border-border bg-surface p-6 space-y-3"
              >
                <p className="eyebrow-label">{clinic.label}</p>
                <h3 className="heading-card">{clinic.name}</h3>
                <p className="text-sm text-muted">{clinic.formattedAddress}</p>
                <ul className="space-y-1 pt-2 text-sm text-foreground">
                  {clinic.timings.map((slot) => (
                    <li key={slot.days}>
                      <span className="font-medium">{slot.days}:</span>{" "}
                      {slot.sessions.join(" & ")}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
