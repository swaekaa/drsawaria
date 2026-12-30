import { ImageResponse } from "next/og";
import { SITE_CONFIG } from "@/lib/config";

export const alt =
  "Dr. Namish Sawaria, Pediatric and Newborn Care in Thane West";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#F8F7F2",
          color: "#252D2A",
          padding: "64px 72px",
          borderTop: "14px solid #234B43",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span
            style={{
              fontSize: 20,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#9E5D44",
              fontWeight: 700,
            }}
          >
            Compassionate Pediatric Care &bull; Thane West
          </span>
          <span
            style={{
              fontSize: 18,
              color: "#234B43",
              backgroundColor: "#EBF1EC",
              padding: "8px 18px",
              borderRadius: 999,
            }}
          >
            {SITE_CONFIG.domain}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 64,
              lineHeight: 1.08,
              color: "#234B43",
              fontWeight: 700,
            }}
          >
            Dr. Namish Sawaria
          </div>
          <div style={{ fontSize: 30, color: "#252D2A" }}>
            Senior Consultant Pediatrician &bull; MBBS, DCH, DNB (KEM, Mumbai)
          </div>
          <div style={{ fontSize: 22, color: "#5A6760" }}>
            25+ Years Experience &bull; Neonatology, Pediatric Emergency &amp;
            Respiratory Care
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "2px solid #A9BDAF",
            paddingTop: 24,
            fontSize: 20,
            color: "#234B43",
          }}
        >
          <span>Rosa Manhattan (Near Hiranandani Estate)</span>
          <span>Cosmos Regency (Waghbil)</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
