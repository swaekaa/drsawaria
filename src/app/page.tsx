import { JsonLd } from "@/components/common/JsonLd";
import { ClinicLocations } from "@/components/home/ClinicLocations";
import { DoctorProfile } from "@/components/home/DoctorProfile";
import { FAQ } from "@/components/home/FAQ";
import { FinalCTA } from "@/components/home/FinalCTA";
import { Hero } from "@/components/home/Hero";
import { Introduction } from "@/components/home/Introduction";
import { Specialities } from "@/components/home/Specialities";
import { Testimonials } from "@/components/home/Testimonials";
import { TrustSection } from "@/components/home/TrustSection";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import {
  buildAllClinicSchemas,
  buildPageMetadata,
  buildPhysicianSchema,
  buildWebsiteSchema,
} from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Pediatrician & Newborn Specialist in Thane | Dr. Namish Sawaria",
  description:
    "Dr. Namish Sawaria (MBBS, DCH, DNB) offers compassionate newborn, infant, and child healthcare at two clinics in Thane West — near Hiranandani Estate and Waghbil.",
  path: "/",
});

export default function Home() {
  return (
    <>
      <JsonLd
        data={[
          buildWebsiteSchema(),
          buildPhysicianSchema(),
          ...buildAllClinicSchemas(),
        ]}
      />
      <Hero />
      <TrustSection />
      <Introduction />
      <Specialities />
      <WhyChooseUs />
      <DoctorProfile />
      <ClinicLocations />
      <Testimonials />
      <FAQ />
      <FinalCTA />
    </>
  );
}
