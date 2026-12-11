import {
  projectStatusLabels,
  researchStatusLabels,
  statusToneClass,
} from "@/lib/utils";

export function StatusBadge({
  status,
  kind = "project",
}: {
  status: string;
  kind?: "project" | "research";
}) {
  const label =
    kind === "research"
      ? researchStatusLabels[status as keyof typeof researchStatusLabels]
      : projectStatusLabels[status as keyof typeof projectStatusLabels];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-[0.35rem] border px-2.5 py-1 font-mono text-[0.62rem] uppercase tracking-[0.14em] ${statusToneClass(
        status,
      )}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
      {label ?? status}
    </span>
  );
}
