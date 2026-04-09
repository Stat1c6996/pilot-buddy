import { type ClassValue, clsx } from "clsx";
import {
  FlightLogEntry,
  FlightTotals,
  MilestoneProgress,
  ATP_REQUIREMENTS,
  REGIONAL_AIRLINE_MINS,
} from "@/types";
import { format, formatDistanceToNow, parseISO } from "date-fns";

// Tailwind class merger (works without tailwind-merge for skeleton)
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function calculateTotals(entries: FlightLogEntry[]): FlightTotals {
  return entries.reduce(
    (acc, entry) => ({
      totalTime: acc.totalTime + entry.totalTime,
      pic: acc.pic + entry.pic,
      sic: acc.sic + entry.sic,
      dualGiven: acc.dualGiven + entry.dualGiven,
      dualReceived: acc.dualReceived + entry.dualReceived,
      crossCountry: acc.crossCountry + entry.crossCountry,
      night: acc.night + entry.night,
      instrument:
        acc.instrument + entry.actualInstrument + entry.simulatedInstrument,
      approaches: acc.approaches + entry.approaches,
      landings: acc.landings + entry.landings.day + entry.landings.night,
    }),
    {
      totalTime: 0,
      pic: 0,
      sic: 0,
      dualGiven: 0,
      dualReceived: 0,
      crossCountry: 0,
      night: 0,
      instrument: 0,
      approaches: 0,
      landings: 0,
    },
  );
}

export function calculateMilestones(totals: FlightTotals): MilestoneProgress[] {
  const atpMilestones: MilestoneProgress[] = Object.entries(
    ATP_REQUIREMENTS,
  ).map(([key, required]) => {
    const current = totals[key as keyof FlightTotals] as number;
    return {
      name: `ATP — ${formatCategoryName(key)}`,
      description: `${required} hours required for ATP certificate`,
      requiredHours: required,
      currentHours: current,
      percentage: Math.min(100, Math.round((current / required) * 100)),
      category: "atp" as const,
    };
  });

  const airlineMilestones: MilestoneProgress[] = Object.entries(
    REGIONAL_AIRLINE_MINS,
  ).map(([key, required]) => {
    const current = (totals[key as keyof FlightTotals] as number) || 0;
    return {
      name: `Regional Mins — ${formatCategoryName(key)}`,
      description: `${required} hours minimum for regional airline hiring`,
      requiredHours: required,
      currentHours: current,
      percentage: Math.min(100, Math.round((current / required) * 100)),
      category: "airline" as const,
    };
  });

  return [...atpMilestones, ...airlineMilestones];
}

function formatCategoryName(key: string): string {
  const names: Record<string, string> = {
    totalTime: "Total Time",
    crossCountry: "Cross Country",
    night: "Night",
    instrument: "Instrument",
    pic: "PIC",
    multiEngine: "Multi-Engine",
  };
  return names[key] || key;
}

export function formatHours(hours: number): string {
  const h = Math.floor(hours);
  const m = Math.round((hours - h) * 60);
  return `${h}:${m.toString().padStart(2, "0")}`;
}

export function timeAgo(dateString: string): string {
  return formatDistanceToNow(parseISO(dateString), { addSuffix: true });
}

export function formatDate(dateString: string): string {
  return format(parseISO(dateString), "MMM d, yyyy");
}

export function fitScoreColor(score: number): string {
  if (score >= 8) return "text-green-400";
  if (score >= 6) return "text-yellow-400";
  if (score >= 4) return "text-orange-400";
  return "text-red-400";
}

export function conditionsColor(conditions: string): string {
  switch (conditions) {
    case "vfr":
      return "text-green-400";
    case "mvfr":
      return "text-blue-400";
    case "ifr":
      return "text-red-400";
    case "lifr":
      return "text-purple-400";
    default:
      return "text-gray-400";
  }
}
