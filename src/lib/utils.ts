import type {
  ProjectCategory,
  ProjectStatus,
  ResearchStatus,
} from "@/lib/schemas";

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export const categoryLabels: Record<ProjectCategory, string> = {
  "ai-agents": "AI Agents",
  cybersecurity: "Cybersecurity",
  "industrial-ai": "Industrial AI",
  engineering: "Engineering",
};

export const projectStatusLabels: Record<ProjectStatus, string> = {
  completed: "Completed",
  prototype: "Prototype",
  "in-progress": "In progress",
  research: "Research",
  planned: "Planned",
};

export const researchStatusLabels: Record<ResearchStatus, string> = {
  published: "Published",
  "in-preparation": "In preparation",
  draft: "Draft",
  experiment: "Experiment",
};

const statusTone: Record<string, string> = {
  completed: "border-emerald/40 bg-emerald/10 text-emerald",
  prototype: "border-mint/40 bg-mint/10 text-mint",
  "in-progress": "border-emerald/40 bg-emerald/10 text-emerald",
  research: "border-steel bg-white/5 text-platinum",
  planned: "border-steel bg-white/5 text-muted",
  published: "border-emerald/40 bg-emerald/10 text-emerald",
  "in-preparation": "border-mint/40 bg-mint/10 text-mint",
  draft: "border-steel bg-white/5 text-muted",
  experiment: "border-steel bg-white/5 text-platinum",
};

export function statusToneClass(status: string) {
  return statusTone[status] ?? statusTone.planned;
}

export function formatDate(value: string) {
  const normalized = /^\d{4}-\d{2}$/.test(value)
    ? `${value}-01T00:00:00Z`
    : value;
  const date = new Date(normalized);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("en-GB", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export const buttonStyles = {
  primary:
    "inline-flex items-center justify-center gap-2 rounded-control bg-emerald px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-mint focus-visible:bg-mint",
  secondary:
    "inline-flex items-center justify-center gap-2 rounded-control border border-steel bg-transparent px-5 py-3 text-sm font-semibold text-platinum transition-colors hover:border-emerald hover:text-emerald",
  ghost:
    "inline-flex items-center justify-center gap-2 rounded-control px-3 py-2 text-sm font-medium text-muted transition-colors hover:text-platinum",
} as const;

export function buttonClass(variant: keyof typeof buttonStyles = "primary") {
  return buttonStyles[variant];
}
