import { NextResponse } from "next/server";
import { getClinicById } from "@/lib/clinics";
import { formatWhatsAppHref, SITE_CONFIG } from "@/lib/config";
import { appointmentInquirySchema } from "@/lib/validation";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const parsed = appointmentInquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Please review the highlighted fields and try again.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const todayIso = new Date().toISOString().split("T")[0];
  if (data.preferredDate < todayIso) {
    return NextResponse.json(
      {
        error: "Preferred date cannot be in the past.",
        fieldErrors: {
          preferredDate: ["Please select today or an upcoming date."],
        },
      },
      { status: 400 }
    );
  }

  const clinic = getClinicById(data.preferredClinic);
  const referenceId = `INQ-${crypto.randomUUID().slice(0, 6).toUpperCase()}`;

  const lines = [
    `Hello, I would like to submit an appointment inquiry (${referenceId}) for Dr. Namish Sawaria.`,
    `Clinic: ${clinic.name}`,
    `Parent/Guardian: ${data.parentName}`,
    `Contact Number: ${data.phone}`,
    data.childAge ? `Child's Age: ${data.childAge}` : null,
    `Preferred Date: ${data.preferredDate}`,
    `Preferred Session: ${data.preferredTime}`,
    data.message ? `Note: ${data.message}` : null,
  ].filter(Boolean);

  const whatsappUrl = formatWhatsAppHref(
    clinic.whatsappNumber || SITE_CONFIG.contact.whatsappNumber,
    lines.join("\n")
  );

  return NextResponse.json(
    {
      status: "inquiry_prepared",
      confirmed: false,
      referenceId,
      clinicId: clinic.id,
      clinicName: clinic.name,
      whatsappUrl,
    },
    { status: 200 }
  );
}
