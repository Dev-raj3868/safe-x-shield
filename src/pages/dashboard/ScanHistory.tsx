import { Card } from "@/components/ui/card";
import { RiskBadge } from "@/components/RiskBadge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { History, Loader2 } from "lucide-react";
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";

type RiskLevel = "safe" | "warning" | "danger";

interface ScanRecord {
  id: string;
  scan_type: string;
  input_content: string;
  risk_level: RiskLevel;
  confidence: number;
  scam_type: string;
  created_at: string;
}

export default function ScanHistory() {
  const [filter, setFilter] = useState("");
  const [riskFilter, setRiskFilter] = useState<"all" | RiskLevel>("all");
  const [scans, setScans] = useState<ScanRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const { data, error } = await supabase
        .from("scan_history")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(100);
      if (!error && data) {
        setScans(data as unknown as ScanRecord[]);
      }
      setLoading(false);
    };
    load();
  }, []);

  const filtered = scans.filter((h) => {
    const matchesText = h.input_content.toLowerCase().includes(filter.toLowerCase()) || h.scan_type.toLowerCase().includes(filter.toLowerCase());
    const matchesRisk = riskFilter === "all" || h.risk_level === riskFilter;
    return matchesText && matchesRisk;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <History className="h-6 w-6 text-primary" /> Scan History
        </h1>
        <p className="text-muted-foreground">Review all your previous scans.</p>
      </div>
      <div className="flex flex-col sm:flex-row gap-3">
        <Input placeholder="Search history..." value={filter} onChange={(e) => setFilter(e.target.value)} className="max-w-sm" />
        <div className="flex gap-2">
          {(["all", "danger", "warning", "safe"] as const).map((level) => (
            <Button key={level} size="sm" variant={riskFilter === level ? "default" : "outline"} onClick={() => setRiskFilter(level)} className="capitalize">
              {level === "all" ? "All" : level === "danger" ? "High Risk" : level === "warning" ? "Warning" : "Safe"}
            </Button>
          ))}
        </div>
      </div>
      {loading ? (
        <div className="flex justify-center py-12">
          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((h) => (
            <Card key={h.id} className="p-4 border flex items-center justify-between hover:shadow-md transition-shadow">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-medium text-muted-foreground bg-muted rounded px-2 py-0.5 capitalize">{h.scan_type}</span>
                  <span className="text-xs text-muted-foreground">{new Date(h.created_at).toLocaleDateString()}</span>
                  <span className="text-xs text-muted-foreground">{h.scam_type}</span>
                </div>
                <p className="text-sm text-foreground truncate">{h.input_content}</p>
              </div>
              <div className="flex items-center gap-3 ml-4">
                <span className="text-sm font-medium text-muted-foreground">{h.confidence}%</span>
                <RiskBadge level={h.risk_level} />
              </div>
            </Card>
          ))}
          {filtered.length === 0 && <p className="text-center text-muted-foreground py-8">{scans.length === 0 ? "No scans yet. Try scanning a message or link!" : "No results found."}</p>}
        </div>
      )}
    </div>
  );
}
