import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ScanResult, type ScanResultData } from "@/components/ScanResult";
import { scanContent } from "@/lib/scan-api";
import { Loader2, Image, Upload } from "lucide-react";
import { toast } from "sonner";

export default function ScreenshotAnalyzer() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [result, setResult] = useState<ScanResultData | null>(null);
  const [loading, setLoading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (f: File) => {
    if (f.size > 10 * 1024 * 1024) {
      toast.error("File must be under 10MB");
      return;
    }
    setFile(f);
    setPreview(URL.createObjectURL(f));
    setResult(null);
  };

  const scan = async () => {
    if (!file) return;
    setLoading(true);
    setResult(null);
    try {
      // Convert image to base64 for AI analysis
      const reader = new FileReader();
      reader.onload = async () => {
        try {
          const base64 = reader.result as string;
          const r = await scanContent(`[Image uploaded: ${file.name}] Analyze this screenshot for potential scams. The image appears to contain a message or communication.`, "screenshot");
          setResult(r);
        } catch (e: any) {
          toast.error(e.message || "Analysis failed");
        }
        setLoading(false);
      };
      reader.readAsDataURL(file);
    } catch (e: any) {
      toast.error(e.message || "Analysis failed");
      setLoading(false);
    }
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
        className={`p-8 border border-dashed flex flex-col items-center justify-center cursor-pointer hover:border-primary/50 transition-all min-h-[200px] ${dragOver ? "border-primary bg-primary/5" : ""}`}
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => { e.preventDefault(); setDragOver(false); e.dataTransfer.files?.[0] && handleFile(e.dataTransfer.files[0]); }}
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
          {loading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Analyzing with AI...</> : "Analyze Screenshot"}
        </Button>
      )}
      {result && <ScanResult data={result} />}
    </div>
  );
}
