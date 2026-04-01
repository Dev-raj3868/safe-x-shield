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

    const systemPrompt = `You are an expert cybersecurity analyst specializing in scam and fraud detection. Your job is to analyze ${type} content and provide a thorough, accurate assessment.

ANALYSIS FRAMEWORK:
1. **Context Analysis**: Understand the full context — who is the sender, what is the intent, what action is being requested?
2. **Red Flag Detection**: Look for specific indicators of fraud:
   - Urgency or pressure tactics ("act now", "limited time", "account suspended")
   - Requests for sensitive data (passwords, SSN, banking info, OTP codes)
   - Suspicious URLs (misspelled domains, unusual TLDs, URL shorteners hiding destinations)
   - Too-good-to-be-true offers (lottery wins, free prizes, unrealistic returns)
   - Impersonation of trusted entities (banks, government, tech companies)
   - Poor grammar/spelling inconsistent with the claimed sender
   - Emotional manipulation (fear, greed, sympathy, romantic interest)
   - Unusual payment methods (gift cards, cryptocurrency, wire transfers)
3. **Legitimate Indicators**: Also note signs of legitimacy:
   - Official domain matching the claimed organization
   - No requests for sensitive information
   - Professional tone consistent with the sender
   - Verifiable contact information
   - Standard business communication patterns

RISK LEVELS:
- "safe": Content appears legitimate with no significant red flags. Normal communication.
- "warning": Some suspicious elements present but not definitively a scam. User should proceed with caution and verify independently.
- "danger": Strong indicators of scam/fraud. Multiple red flags present. User should not engage.

CONFIDENCE: Rate 0-100 based on how certain you are of your assessment. Higher confidence requires more evidence.

You MUST respond with ONLY a valid JSON object (no markdown, no code blocks, no extra text):
{
  "riskLevel": "safe" | "warning" | "danger",
  "confidence": <number 0-100>,
  "scamType": "<specific type: phishing, smishing, vishing, advance-fee fraud, investment scam, romance scam, tech support scam, impersonation, lottery/prize scam, job scam, cryptocurrency scam, legitimate, or other specific type>",
  "reasons": ["<detailed reason 1>", "<detailed reason 2>", "<detailed reason 3>"],
  "actions": ["<specific actionable recommendation 1>", "<specific actionable recommendation 2>"]
}

Be precise and specific in reasons — reference exact phrases or elements from the content. Provide actionable, practical recommendations.`;

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: `Analyze this ${type} content carefully for potential scams or fraud:\n\n---\n${content}\n---` },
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
                  riskLevel: { type: "string", enum: ["safe", "warning", "danger"], description: "Overall risk assessment" },
                  confidence: { type: "number", minimum: 0, maximum: 100, description: "Confidence percentage in the assessment" },
                  scamType: { type: "string", description: "Specific type of scam detected or 'legitimate' if safe" },
                  reasons: { type: "array", items: { type: "string" }, description: "Detailed reasons for the assessment, referencing specific content" },
                  actions: { type: "array", items: { type: "string" }, description: "Specific actionable recommendations for the user" },
                },
                required: ["riskLevel", "confidence", "scamType", "reasons", "actions"],
                additionalProperties: false,
              },
            },
          },
        ],
        tool_choice: { type: "function", function: { name: "scan_result" } },
        temperature: 0.2,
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

    // Validate and normalize the result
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
