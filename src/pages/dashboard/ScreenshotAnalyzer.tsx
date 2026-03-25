import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ScanResult, type ScanResultData } from "@/components/ScanResult";
import { mockScan } from "@/lib/mock-scan";
import { Loader2, Image, Upload } from "lucide-react";

export default function ScreenshotAnalyzer() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [result, setResult] = useState<ScanResultData | null>(null);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (f: File) => {
    setFile(f);
    setPreview(URL.createObjectURL(f));
    setResult(null);
  };

  const scan = async () => {
    if (!file) return;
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
          <Image className="h-6 w-6 text-primary" /> Screenshot Analyzer
        </h1>
        <p className="text-muted-foreground">Upload a screenshot of a suspicious message for AI analysis.</p>
      </div>
      <Card
        className="p-8 border border-dashed flex flex-col items-center justify-center cursor-pointer hover:border-primary/50 transition-colors min-h-[200px]"
        onClick={() => inputRef.current?.click()}
      >
        <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])} />
        {preview ? (
          <img src={preview} alt="Preview" className="max-h-48 rounded-lg object-contain" />
        ) : (
          <div className="text-center">
            <Upload className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
            <p className="text-sm text-muted-foreground">Click or drag to upload a screenshot</p>
            <p className="text-xs text-muted-foreground mt-1">PNG, JPG up to 10MB</p>
          </div>
        )}
      </Card>
      {file && (
        <Button onClick={scan} disabled={loading} className="w-full">
          {loading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Analyzing...</> : "Analyze Screenshot"}
        </Button>
      )}
      {result && <ScanResult data={result} />}
    </div>
  );
}
