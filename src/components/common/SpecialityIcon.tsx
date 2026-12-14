import {
  Apple,
  Baby,
  HeartPulse,
  Ruler,
  ShieldCheck,
  Stethoscope,
  Thermometer,
  Wind,
} from "lucide-react";
import type { SpecialityIconName } from "@/lib/types";

interface SpecialityIconProps {
  name: SpecialityIconName;
  className?: string;
}

const ICON_MAP = {
  baby: Baby,
  "shield-check": ShieldCheck,
  wind: Wind,
  thermometer: Thermometer,
  stethoscope: Stethoscope,
  "heart-pulse": HeartPulse,
  ruler: Ruler,
  apple: Apple,
} as const;

/**
 * Maps centralized speciality icon identifiers to Lucide React icons.
 */
export function SpecialityIcon({
  name,
  className = "h-5 w-5",
}: SpecialityIconProps) {
  const Icon = ICON_MAP[name];
  return <Icon className={className} aria-hidden="true" />;
}
