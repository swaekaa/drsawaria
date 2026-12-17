import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { Container } from "@/components/common/Container";
import { JsonLd } from "@/components/common/JsonLd";
import { Section } from "@/components/common/Section";
import { DisplayHeading, Eyebrow } from "@/components/common/Typography";
import { CLINIC_LOCATIONS } from "@/lib/clinics";
import { formatTelHref, SITE_CONFIG } from "@/lib/config";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Privacy Policy & Medical Disclaimer",
  description:
    "Privacy policy, appointment inquiry data handling, and medical disclaimer for Dr. Sawaria's Clinic in Thane West.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <Section tone="ivory" spacing="default">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy-policy" },
        ])}
      />
      <Container size="narrow" className="space-y-10">
        <Breadcrumbs
          items={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
        />

        <header className="space-y-3 border-b border-border pb-6">
          <Eyebrow>Legal &amp; Patient Trust</Eyebrow>
          <DisplayHeading as="h1" size="section">
            Privacy Policy &amp; Medical Disclaimer
          </DisplayHeading>
          <p className="text-sm text-muted">
            Applicable to {SITE_CONFIG.domain} &bull; {SITE_CONFIG.legal.copyrightHolder}
          </p>
        </header>

        <div className="space-y-8 text-sm leading-relaxed text-foreground/90 sm:text-base">
          <section className="space-y-2.5">
            <h2 className="font-serif text-2xl text-foreground">
              1. Appointment Inquiry Information
            </h2>
            <p>
              When you submit an appointment inquiry through this website, we
              request only basic coordination details such as parent or guardian
              name, contact telephone number, preferred clinic location, and
              preferred date or session. Please do not submit sensitive medical
              records, diagnostic reports, or detailed clinical histories through
              website inquiry forms.
            </p>
            <p>
              Submitting an inquiry does not establish a confirmed appointment
              slot until our clinic staff follows up with you by phone or
              WhatsApp.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-serif text-2xl text-foreground">
              2. How Information Is Used
            </h2>
            <p>
              Inquiry details are used solely to respond to scheduling requests
              and coordinate pediatric consultations at either our Rosa Manhattan
              (near Hiranandani Estate) or Cosmos Regency (Waghbil) clinic in
              Thane West. We do not sell, rent, or distribute parent contact
              information to third-party marketers.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-serif text-2xl text-foreground">
              3. Third-Party Links (WhatsApp &amp; Maps)
            </h2>
            <p>
              This website provides optional links to WhatsApp for appointment
              inquiries and Google Maps for clinic directions. Interactions with
              those external services are governed by their respective privacy
              policies.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-serif text-2xl text-foreground">
              4. Medical Disclaimer
            </h2>
            <p>
              All medical descriptions on {SITE_CONFIG.domain} are provided for
              general educational awareness only and do not constitute
              personalized medical advice, diagnosis, or treatment. Always seek
              direct in-person evaluation from a qualified pediatrician for any
              questions regarding your child&apos;s health or urgent symptoms.
            </p>
          </section>

          <section className="space-y-2.5 rounded-2xl border border-border bg-surface p-6">
            <h2 className="font-serif text-xl text-foreground">
              5. Clinic Contact
            </h2>
            <p className="text-sm text-muted">
              For privacy questions or direct appointment assistance, please call{" "}
              <a
                href={formatTelHref(SITE_CONFIG.contact.primaryPhone)}
                className="font-medium text-primary hover:underline"
              >
                {SITE_CONFIG.contact.primaryPhone}
              </a>{" "}
              or{" "}
              <a
                href={formatTelHref(SITE_CONFIG.contact.secondaryPhone)}
                className="font-medium text-primary hover:underline"
              >
                {SITE_CONFIG.contact.secondaryPhone}
              </a>
              .
            </p>
            <ul className="space-y-1 pt-2 text-[13px] text-muted">
              {CLINIC_LOCATIONS.map((clinic) => (
                <li key={clinic.id}>
                  <span className="font-medium text-foreground">
                    {clinic.address.building}:
                  </span>{" "}
                  {clinic.formattedAddress}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </Container>
    </Section>
  );
}
