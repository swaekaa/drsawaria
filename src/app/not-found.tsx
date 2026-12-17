import { ArrowLeft, Calendar } from "lucide-react";
import { Button } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { Section } from "@/components/common/Section";
import { DisplayHeading, Eyebrow, LeadText } from "@/components/common/Typography";

export default function NotFound() {
  return (
    <Section tone="ivory" spacing="spacious">
      <Container size="narrow" className="text-center space-y-6">
        <Eyebrow>Page Not Found</Eyebrow>
        <DisplayHeading as="h1" size="section">
          We couldn&apos;t find the page you were looking for.
        </DisplayHeading>
        <LeadText className="mx-auto max-w-lg">
          The page may have been moved or does not exist. You can return to the
          homepage, view our Thane West clinics, or submit an appointment
          inquiry.
        </LeadText>
        <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center">
          <Button
            href="/"
            className="w-full sm:w-auto"
            leftIcon={<ArrowLeft className="h-4 w-4" aria-hidden="true" />}
          >
            Back to Home
          </Button>
          <Button
            href="/contact#appointment-inquiry"
            variant="secondary"
            className="w-full sm:w-auto"
            leftIcon={<Calendar className="h-4 w-4" aria-hidden="true" />}
          >
            Request Appointment
          </Button>
        </div>
      </Container>
    </Section>
  );
}
