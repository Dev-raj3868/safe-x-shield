import { Card } from "@/components/ui/card";
import { RiskBadge } from "@/components/RiskBadge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { History } from "lucide-react";
import { useState } from "react";

const mockHistory = [
  { id: 1, type: "Message", input: "Your bank account has been locked...", risk: "danger" as const, confidence: 94, date: "2026-03-25" },
  { id: 2, type: "Link", input: "https://free-prize-winner.com/claim", risk: "danger" as const, confidence: 88, date: "2026-03-24" },
  { id: 3, type: "Message", input: "Your package is on the way. Track: ...", risk: "safe" as const, confidence: 91, date: "2026-03-24" },
  { id: 4, type: "Link", input: "https://docs.google.com/forms/abc", risk: "warning" as const, confidence: 62, date: "2026-03-23" },
  { id: 5, type: "Screenshot", input: "screenshot_whatsapp.png", risk: "danger" as const, confidence: 87, date: "2026-03-22" },
];

export default function ScanHistory() {
  const [filter, setFilter] = useState("");
  const filtered = mockHistory.filter((h) => h.input.toLowerCase().includes(filter.toLowerCase()) || h.type.toLowerCase().includes(filter.toLowerCase()));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <History className="h-6 w-6 text-primary" /> Scan History
        </h1>
        <p className="text-muted-foreground">Review all your previous scans.</p>
      </div>
      <Input placeholder="Search history..." value={filter} onChange={(e) => setFilter(e.target.value)} className="max-w-sm" />
      <div className="space-y-3">
        {filtered.map((h) => (
          <Card key={h.id} className="p-4 border flex items-center justify-between">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-medium text-muted-foreground bg-muted rounded px-2 py-0.5">{h.type}</span>
                <span className="text-xs text-muted-foreground">{h.date}</span>
              </div>
              <p className="text-sm text-foreground truncate">{h.input}</p>
            </div>
            <div className="flex items-center gap-3 ml-4">
              <span className="text-sm font-medium text-muted-foreground">{h.confidence}%</span>
              <RiskBadge level={h.risk} />
            </div>
          </Card>
        ))}
        {filtered.length === 0 && <p className="text-center text-muted-foreground py-8">No results found.</p>}
      </div>
    </div>
  );
}
