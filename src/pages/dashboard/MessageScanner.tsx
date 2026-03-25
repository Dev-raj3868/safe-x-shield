import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { ScanResult, type ScanResultData } from "@/components/ScanResult";
import { mockScan } from "@/lib/mock-scan";
import { Loader2, MessageSquare } from "lucide-react";

export default function MessageScanner() {
  const [text, setText] = useState("");
  const [result, setResult] = useState<ScanResultData | null>(null);
  const [loading, setLoading] = useState(false);

  const scan = async () => {
    if (!text.trim()) return;
    setLoading(true);
    setResult(null);
    const r = await mockScan();
    setResult(r);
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
      <Card className="p-6 border">
        <Textarea
          placeholder="Paste suspicious text message, email, or SMS here..."
          className="min-h-[150px] resize-none mb-4"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <Button onClick={scan} disabled={loading || !text.trim()} className="w-full">
          {loading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Analyzing...</> : "Scan Message"}
        </Button>
      </Card>
      {result && <ScanResult data={result} />}
    </div>
  );
}
