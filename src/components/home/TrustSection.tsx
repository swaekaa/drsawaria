import { Award, Baby, Building2, Stethoscope } from "lucide-react";
import { Container } from "@/components/common/Container";
import { Reveal } from "@/components/common/Reveal";
import { DOCTOR_PROFILE } from "@/lib/doctor";

const TRUST_ITEMS = [
  {
    icon: Award,
    title: `${DOCTOR_PROFILE.yearsOfExperience}+ Years Experience`,
    subtitle: "Dedicated pediatric & child healthcare in Thane",
  },
  {
    icon: Stethoscope,
    title: "KEM Hospital Alumni",
    subtitle: "MBBS, DCH & DNB in Pediatrics, Mumbai",
  },
  {
    icon: Baby,
    title: "Neonatology & Emergency",
    subtitle: "Specialized newborn & respiratory care",
  },
  {
    icon: Building2,
    title: "Two Thane West Clinics",
    subtitle: "Rosa Manhattan & Cosmos Regency, Waghbil",
  },
] as const;

/**
 * Grounded horizontal trust indicator band displaying verified practice credentials.
 */
export function TrustSection() {
  return (
    <section
      aria-label="Practice highlights"
      className="border-y border-primary/20 bg-primary text-white"
    >
      <Container className="py-8 sm:py-10">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {TRUST_ITEMS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal
                key={item.title}
                delay={idx * 0.05}
                className="flex items-start gap-3.5"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-accent">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="space-y-0.5">
                  <h2 className="font-sans text-sm font-semibold text-white">
                    {item.title}
                  </h2>
                  <p className="text-xs leading-relaxed text-white/75">
                    {item.subtitle}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
