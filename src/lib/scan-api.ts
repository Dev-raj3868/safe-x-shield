import { supabase } from "@/integrations/supabase/client";
import type { ScanResultData } from "@/components/ScanResult";

export async function scanContent(content: string, type: "message" | "link" | "screenshot"): Promise<ScanResultData> {
  const { data, error } = await supabase.functions.invoke("scan", {
    body: { content, type },
  });

  if (error) {
    throw new Error(error.message || "Scan failed");
  }

  if (data.error) {
    throw new Error(data.error);
  }

  const result = data as ScanResultData;

  // Save to scan history (fire and forget — don't block the UI)
  const { data: { user } } = await supabase.auth.getUser();
  if (user) {
    supabase.from("scan_history").insert({
      user_id: user.id,
      scan_type: type,
      input_content: content.substring(0, 500),
      risk_level: result.riskLevel,
      confidence: result.confidence,
      scam_type: result.scamType,
      reasons: result.reasons as any,
      actions: result.actions as any,
    }).then(({ error }) => {
      if (error) console.error("Failed to save scan history:", error);
    });
  }

  return result;
}
