import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { ScanResult, type ScanResultData } from "@/components/ScanResult";
import { scanContent, DailyLimitExceededError } from "@/lib/scan-api";
import { Loader2, Link2 } from "lucide-react";
import { toast } from "sonner";

export default function LinkScanner() {
  const [url, setUrl] = useState("");
  const [result, setResult] = useState<ScanResultData | null>(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const scan = async () => {
    if (!url.trim()) return;
    setLoading(true);
    setResult(null);
    try {
      const r = await scanContent(url, "link");
      setResult(r);
    } catch (e: any) {
      if (e instanceof DailyLimitExceededError) {
        toast.error("Daily limit reached! Redirecting to upgrade...");
        navigate("/dashboard/upgrade");
        return;
      }
      toast.error(e.message || "Scan failed");
    }
    setLoading(false);
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <Link2 className="h-6 w-6 text-primary" /> Link Scanner
        </h1>
        <p className="text-muted-foreground">Enter a suspicious URL to check if it's safe.</p>
      </div>
      <Card className="p-6 border hover:shadow-md transition-shadow">
        <div className="flex gap-3">
          <Input
            placeholder="https://suspicious-link.com..."
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="flex-1"
          />
          <Button onClick={scan} disabled={loading || !url.trim()}>
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Check Link"}
          </Button>
        </div>
      </Card>
      {result && <ScanResult data={result} />}
    </div>
  );
}
