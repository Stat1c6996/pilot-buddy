// ============================================
// Pilot Buddy — Core Types
// Shared between web + future mobile app
// ============================================

export interface JobListing {
  id: string;
  title: string;
  company: string;
  location: string;
  type:
    | "cfi"
    | "cfii"
    | "charter"
    | "airline"
    | "corporate"
    | "cargo"
    | "survey"
    | "banner_tow"
    | "skydive"
    | "medevac"
    | "other";
  pay: string | null;
  requirements: string;
  minimumHours: number | null;
  certificatesRequired: string[];
  url: string;
  source:
    | "jsfirm"
    | "avcrew"
    | "climbto350"
    | "indeed"
    | "airlineapps"
    | "aopa"
    | "direct"
    | "other";
  fitScore: number; // 1-10
  strategicNotes: string | null;
  hourBuildingPotential: "high" | "medium" | "low" | null;
  postedAt: string;
  expiresAt: string | null;
  savedAt: string;
  applied: boolean;
  applicationStatus:
    | "not_applied"
    | "applied"
    | "interviewing"
    | "offered"
    | "rejected"
    | "accepted";
  notes: string | null;
}

export interface FlightLogEntry {
  id: string;
  date: string;
  aircraftType: string;
  aircraftIdent: string;
  routeFrom: string;
  routeTo: string;
  totalTime: number;
  pic: number;
  sic: number;
  dualGiven: number;
  dualReceived: number;
  crossCountry: number;
  night: number;
  actualInstrument: number;
  simulatedInstrument: number;
  approaches: number;
  landings: { day: number; night: number };
  remarks: string;
  createdAt: string;
}

export interface FlightTotals {
  totalTime: number;
  pic: number;
  sic: number;
  dualGiven: number;
  dualReceived: number;
  crossCountry: number;
  night: number;
  instrument: number;
  approaches: number;
  landings: number;
}

export interface MilestoneProgress {
  name: string;
  description: string;
  requiredHours: number;
  currentHours: number;
  percentage: number;
  category: "atp" | "airline" | "insurance" | "custom";
}

export interface DailyBriefing {
  id: string;
  date: string;
  newJobs: JobListing[];
  expiringDeadlines: Deadline[];
  weatherSummary: WeatherBrief | null;
  marketPulse: string;
  actionItems: string[];
  createdAt: string;
}

export interface Deadline {
  id: string;
  title: string;
  date: string;
  type:
    | "application"
    | "event"
    | "scholarship"
    | "medical"
    | "certificate"
    | "custom";
  notes: string | null;
  completed: boolean;
}

export interface ChecklistItem {
  id: string;
  category: string;
  label: string;
  completed: boolean;
  dueDate: string | null;
  notes: string | null;
}

export interface WeatherBrief {
  station: string;
  metar: string;
  taf: string | null;
  conditions: "vfr" | "mvfr" | "ifr" | "lifr";
  winds: string;
  visibility: string;
  ceiling: string | null;
  tempDewpoint: string;
  remarks: string | null;
  fetchedAt: string;
}

export interface Opportunity {
  id: string;
  title: string;
  type: "pipeline" | "event" | "scholarship" | "networking" | "training";
  organization: string;
  description: string;
  deadline: string | null;
  url: string | null;
  fitScore: number;
  notes: string | null;
  status: "upcoming" | "applied" | "attending" | "completed" | "missed";
}

export interface UserSettings {
  homeAirport: string;
  weatherStations: string[];
  certificatesHeld: string[];
  totalHoursGoal: number;
  preferredJobTypes: JobListing["type"][];
  notificationsEnabled: boolean;
  briefingTime: string; // HH:MM
  theme: "light" | "dark" | "system";
}

// For the milestone tracker — ATP/airline requirements
export const ATP_REQUIREMENTS = {
  totalTime: 1500,
  crossCountry: 500,
  night: 100,
  instrument: 75,
  pic: 250,
} as const;

export const REGIONAL_AIRLINE_MINS = {
  totalTime: 1500,
  crossCountry: 200,
  night: 50,
  instrument: 40,
  multiEngine: 25,
} as const;
