import { cn } from "@/lib/utils";

type RiskLevel = "safe" | "warning" | "danger";

const config: Record<RiskLevel, { label: string; bg: string; text: string }> = {
  safe: { label: "Safe", bg: "bg-success/10", text: "text-success" },
  warning: { label: "Warning", bg: "bg-warning/10", text: "text-warning" },
  danger: { label: "Danger", bg: "bg-danger/10", text: "text-danger" },
};

export function RiskBadge({ level }: { level: RiskLevel }) {
  const c = config[level];
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-semibold", c.bg, c.text)}>
      <span className={cn("h-2 w-2 rounded-full", level === "safe" ? "bg-success" : level === "warning" ? "bg-warning" : "bg-danger")} />
      {c.label}
    </span>
  );
}
