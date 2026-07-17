export type Template =
  | "School Management System"
  | "Pharmacy POS"
  | "Hospital Management System"
  | "AI Legal Assistant"
  | "Inventory Management"
  | "Custom Application";

export type Plan = "Starter" | "Business" | "Enterprise";

export type Region = "Africa (Nairobi)" | "Europe (Frankfurt)" | "North America (Ohio)";

export interface AppRecord {
  id: string;
  name: string;
  template: Template;
  description: string;
  plan: Plan;
  regions: Region[];
  createdAt: string;
  status: "draft" | "building" | "live";
  completedPhases: number; // 3,4,5,6 -> counts completed
  url: string;
  metrics: {
    cpu: number;
    memory: number;
    storageGb: number;
    users: number;
    uptime: string;
  };
}

export interface StepDef {
  id: string;
  label: string;
  logs: string[];
}

export interface PhaseDef {
  id: string;
  number: 3 | 4 | 5 | 6;
  name: string;
  tagline: string;
  color: string;
  steps: StepDef[];
}
