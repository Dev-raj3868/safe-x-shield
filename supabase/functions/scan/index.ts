import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response(null, { headers: corsHeaders });

  try {
    const { content, type } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY is not configured");

    const systemPrompt = `You are an expert cybersecurity analyst. Analyze ${type} content for scam/fraud indicators.

CRITICAL ACCURACY RULES:
- MOST content from legitimate companies (Google, Amazon, banks, etc.) is SAFE. Do NOT flag legitimate communications as dangerous.
- A message is only "danger" if it has MULTIPLE STRONG red flags (e.g. asking for passwords + fake urgency + suspicious sender).
- A message is "warning" only if it has 1-2 mild suspicious elements but could still be legitimate.
- A message is "safe" if it appears to be normal, legitimate communication with no meaningful red flags.
- Well-known domain names (google.com, amazon.com, paypal.com, etc.) are LEGITIMATE unless misspelled.
- Standard notifications (order confirmations, shipping updates, account alerts from real companies) are SAFE.
- Just because a message mentions money, accounts, or security does NOT make it a scam.

RED FLAGS (must have multiple to be "danger"):
- Requesting passwords, OTPs, SSN, or bank PINs directly
- Misspelled domains impersonating real companies (e.g., g00gle.com, amaz0n.net)
- Unsolicited prize/lottery/inheritance notifications
- Pressure to act immediately with threats of account closure
- Requests for unusual payment methods (gift cards, crypto, wire to unknown accounts)
- Grammar/spelling inconsistent with claimed professional sender
- Links that don't match the claimed organization

LEGITIMATE INDICATORS (these mean SAFE):
- Official domains matching the claimed company
- Standard transactional content (receipts, confirmations, status updates)
- No requests for sensitive credentials
- Professional formatting consistent with the brand
- Known service notifications (2FA codes you requested, delivery updates, etc.)

RISK LEVELS:
- "safe": Legitimate content. No significant red flags. Confidence should be 80-95.
- "warning": Some suspicious elements but not conclusive. Needs verification. Confidence 50-75.  
- "danger": Clear scam with multiple strong indicators. Confidence 80-98.

Respond with ONLY valid JSON (no markdown):
{
  "riskLevel": "safe" | "warning" | "danger",
  "confidence": <number 0-100>,
  "scamType": "<specific type or 'legitimate'>",
  "reasons": ["<specific reason referencing exact content>"],
  "actions": ["<actionable recommendation>"]
}`;

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: `Analyze this ${type} content. Be accurate — do NOT mark safe content as dangerous:\n\n---\n${content}\n---` },
        ],
        tools: [
          {
            type: "function",
            function: {
              name: "scan_result",
              description: "Return the structured scam analysis result",
              parameters: {
                type: "object",
                properties: {
                  riskLevel: { type: "string", enum: ["safe", "warning", "danger"], description: "Overall risk assessment - use 'safe' for legitimate content" },
                  confidence: { type: "number", minimum: 0, maximum: 100, description: "Confidence percentage" },
                  scamType: { type: "string", description: "Type of scam or 'legitimate' if safe" },
                  reasons: { type: "array", items: { type: "string" }, description: "Specific reasons referencing exact content" },
                  actions: { type: "array", items: { type: "string" }, description: "Actionable recommendations" },
                },
                required: ["riskLevel", "confidence", "scamType", "reasons", "actions"],
                additionalProperties: false,
              },
            },
          },
        ],
        tool_choice: { type: "function", function: { name: "scan_result" } },
        temperature: 0.1,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limited. Please try again shortly." }), {
          status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "AI credits exhausted. Please add funds." }), {
          status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      const t = await response.text();
      console.error("AI gateway error:", response.status, t);
      throw new Error("AI gateway error");
    }

    const data = await response.json();
    const toolCall = data.choices?.[0]?.message?.tool_calls?.[0];
    let result;
    if (toolCall) {
      result = JSON.parse(toolCall.function.arguments);
    } else {
      const content_str = data.choices?.[0]?.message?.content || "";
      const cleaned = content_str.replace(/```json?\n?/g, "").replace(/```/g, "").trim();
      result = JSON.parse(cleaned);
    }

    if (!["safe", "warning", "danger"].includes(result.riskLevel)) {
      result.riskLevel = "warning";
    }
    result.confidence = Math.max(0, Math.min(100, Math.round(result.confidence || 50)));
    if (!Array.isArray(result.reasons) || result.reasons.length === 0) {
      result.reasons = ["Analysis completed but no specific indicators found."];
    }
    if (!Array.isArray(result.actions) || result.actions.length === 0) {
      result.actions = ["Exercise general caution with unsolicited communications."];
    }

    return new Response(JSON.stringify(result), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("scan error:", e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
