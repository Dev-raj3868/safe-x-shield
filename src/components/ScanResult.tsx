import { RiskBadge } from "./RiskBadge";
import { Card } from "@/components/ui/card";
import { Shield, AlertTriangle, CheckCircle } from "lucide-react";

export interface ScanResultData {
  riskLevel: "safe" | "warning" | "danger";
  confidence: number;
  scamType: string;
  reasons: string[];
  actions: string[];
}

export function ScanResult({ data }: { data: ScanResultData }) {
  const Icon = data.riskLevel === "safe" ? CheckCircle : data.riskLevel === "warning" ? AlertTriangle : Shield;
  const iconColor = data.riskLevel === "safe" ? "text-success" : data.riskLevel === "warning" ? "text-warning" : "text-danger";

  return (
    <Card className="p-6 space-y-5 border shadow-sm animate-fade-in">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Icon className={`h-8 w-8 ${iconColor}`} />
          <div>
            <h3 className="font-semibold text-foreground text-lg">Analysis Complete</h3>
            <p className="text-sm text-muted-foreground">{data.scamType}</p>
          </div>
        </div>
        <RiskBadge level={data.riskLevel} />
      </div>

      <div className="flex items-center gap-4">
        <div className="flex-1 h-2.5 rounded-full bg-muted overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-700 ${
              data.riskLevel === "safe" ? "bg-success" : data.riskLevel === "warning" ? "bg-warning" : "bg-danger"
            }`}
            style={{ width: `${data.confidence}%` }}
          />
        </div>
        <span className="text-sm font-semibold text-foreground">{data.confidence}%</span>
      </div>

      <div>
        <h4 className="text-sm font-semibold text-foreground mb-2">Key Findings</h4>
        <ul className="space-y-1.5">
          {data.reasons.map((r, i) => (
            <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-muted-foreground/40 shrink-0" />
              {r}
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h4 className="text-sm font-semibold text-foreground mb-2">Recommended Actions</h4>
        <ul className="space-y-1.5">
          {data.actions.map((a, i) => (
            <li key={i} className="text-sm text-primary flex items-start gap-2">
              <CheckCircle className="h-4 w-4 mt-0.5 shrink-0" />
              {a}
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
}
