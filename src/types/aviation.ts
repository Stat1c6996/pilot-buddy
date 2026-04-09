export interface JobListing {
  id: string;
  title: string;
  company: string;
  location: string;
  type: "cfi" | "cfii" | "charter" | "airline" | "corporate" | "cargo" | "survey" | "banner_tow" | "skydive" | "medevac" | "other";
  pay: string | null;
  fitScore: number;
  source: string;
  hourBuilding: "high" | "medium" | "low" | null;
  applied: boolean;
  status: string;
}

export interface FlightLogEntry {
  id: string;
  date: string;
  aircraft: string;
  ident: string;
  from: string;
  to: string;
  total: number;
  pic: number;
  dualGiven: number;
  xc: number;
  night: number;
  inst: number;
  ldgDay: number;
  ldgNight: number;
  remarks: string;
}

export interface WeatherStation {
  station: string;
  name: string;
  metar: string;
  conditions: "vfr" | "mvfr" | "ifr" | "lifr";
  winds: string;
  visibility: string;
  ceiling: string;
  temp: string;
}

export interface Opportunity {
  id: string;
  title: string;
  type: "pipeline" | "event" | "scholarship" | "networking" | "training";
  org: string;
  deadline: string;
  fitScore: number;
  status: string;
  description: string;
}

export interface ChecklistCategory {
  category: string;
  items: ChecklistItem[];
}

export interface ChecklistItem {
  id: string;
  label: string;
  completed: boolean;
}

export const ATP_REQUIREMENTS = {
  totalTime: 1500,
  crossCountry: 500,
  night: 100,
  instrument: 75,
  pic: 250,
} as const;
