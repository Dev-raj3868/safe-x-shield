import { Card } from "@/components/ui/card";
import { Shield, MessageSquare, Link2, AlertTriangle } from "lucide-react";

const stats = [
  { label: "Total Scans", value: "128", icon: Shield, color: "text-primary" },
  { label: "Messages Scanned", value: "84", icon: MessageSquare, color: "text-primary" },
  { label: "Links Checked", value: "32", icon: Link2, color: "text-primary" },
  { label: "Threats Detected", value: "12", icon: AlertTriangle, color: "text-danger" },
];

export default function Overview() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back. Here's your security overview.</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <Card key={s.label} className="p-5 border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">{s.label}</p>
                <p className="text-3xl font-bold text-foreground mt-1">{s.value}</p>
              </div>
              <s.icon className={`h-8 w-8 ${s.color} opacity-80`} />
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
