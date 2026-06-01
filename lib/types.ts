export type Business = "abiemaxey" | "happyvoyager" | "talentmucho";

export type TaskPriority = "high" | "medium" | "low";

export interface Task {
  id: string;
  title: string;
  business: Business;
  priority: TaskPriority;
  done: boolean;
  createdAt: string;
}

export type PipelineStage = "lead" | "active" | "proposal" | "won" | "lost";

export interface Deal {
  id: string;
  clientName: string;
  business: Business;
  stage: PipelineStage;
  value: number;
  notes: string;
  createdAt: string;
}

export const BUSINESS_LABELS: Record<Business, string> = {
  abiemaxey: "ABIE MAXEY",
  happyvoyager: "HAPPY VOYAGER",
  talentmucho: "TALENT MUCHO",
};

export const BUSINESS_COLORS: Record<Business, string> = {
  abiemaxey: "bg-neo-accent",
  happyvoyager: "bg-neo-secondary",
  talentmucho: "bg-neo-muted",
};

export const STAGE_LABELS: Record<PipelineStage, string> = {
  lead: "LEADS",
  active: "ACTIVE",
  proposal: "PROPOSAL",
  won: "WON",
  lost: "LOST",
};

export const STAGE_COLORS: Record<PipelineStage, string> = {
  lead: "bg-neo-muted",
  active: "bg-neo-secondary",
  proposal: "bg-neo-accent",
  won: "bg-black text-white",
  lost: "bg-white",
};

export const PIPELINE_STAGES: PipelineStage[] = ["lead", "active", "proposal", "won"];
