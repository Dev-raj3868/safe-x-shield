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

  return data as ScanResultData;
}
