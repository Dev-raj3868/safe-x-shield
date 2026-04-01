import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { ScanResult, type ScanResultData } from "@/components/ScanResult";
import { scanContent, DailyLimitExceededError } from "@/lib/scan-api";
import { Loader2, MessageSquare } from "lucide-react";
import { toast } from "sonner";

export default function MessageScanner() {
  const [text, setText] = useState("");
  const [result, setResult] = useState<ScanResultData | null>(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const scan = async () => {
    if (!text.trim()) return;
    setLoading(true);
    setResult(null);
    try {
      const r = await scanContent(text, "message");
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
          <MessageSquare className="h-6 w-6 text-primary" /> Message Scanner
        </h1>
        <p className="text-muted-foreground">Paste a suspicious message below to analyze it for scam indicators.</p>
      </div>
      <Card className="p-6 border hover:shadow-md transition-shadow">
        <Textarea
          placeholder="Paste suspicious text message, email, or SMS here..."
          className="min-h-[150px] resize-none mb-4"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <Button onClick={scan} disabled={loading || !text.trim()} className="w-full">
          {loading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Analyzing with AI...</> : "Analyze Message"}
        </Button>
      </Card>
      {result && <ScanResult data={result} />}
    </div>
  );
}
