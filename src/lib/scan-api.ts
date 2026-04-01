import { supabase } from "@/integrations/supabase/client";
import type { ScanResultData } from "@/components/ScanResult";
import { startOfDay, endOfDay } from "date-fns";

const DAILY_LIMIT_FREE = 5;

export class DailyLimitExceededError extends Error {
  constructor() {
    super("Daily scan limit reached. Upgrade to Pro for unlimited scans.");
    this.name = "DailyLimitExceededError";
  }
}

export async function checkDailyLimit(userId: string): Promise<{ used: number; remaining: number }> {
  const now = new Date();
  const { count } = await supabase
    .from("scan_history")
    .select("*", { count: "exact", head: true })
    .eq("user_id", userId)
    .gte("created_at", startOfDay(now).toISOString())
    .lte("created_at", endOfDay(now).toISOString());

  const used = count ?? 0;
  return { used, remaining: Math.max(0, DAILY_LIMIT_FREE - used) };
}

export async function scanContent(content: string, type: "message" | "link" | "screenshot"): Promise<ScanResultData> {
  // Check daily limit before scanning
  const { data: { user } } = await supabase.auth.getUser();
  if (user) {
    const { remaining } = await checkDailyLimit(user.id);
    if (remaining <= 0) {
      throw new DailyLimitExceededError();
    }
  }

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

  // Save to scan history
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
