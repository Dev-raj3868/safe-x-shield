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

    const systemPrompt = `You are a scam detection AI. Analyze the provided ${type} content and return a JSON assessment.
You MUST respond with ONLY a valid JSON object (no markdown, no code blocks) with this exact structure:
{
  "riskLevel": "safe" | "warning" | "danger",
  "confidence": <number 0-100>,
  "scamType": "<string describing the type>",
  "reasons": ["<reason1>", "<reason2>", "<reason3>"],
  "actions": ["<action1>", "<action2>"]
}

Analyze for: phishing, social engineering, fake offers, impersonation, malware links, investment fraud, romance scams, tech support scams.
Be thorough and specific in your reasons. Provide actionable advice.`;

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: `Analyze this ${type} for potential scams:\n\n${content}` },
        ],
        tools: [
          {
            type: "function",
            function: {
              name: "scan_result",
              description: "Return the scam analysis result",
              parameters: {
                type: "object",
                properties: {
                  riskLevel: { type: "string", enum: ["safe", "warning", "danger"] },
                  confidence: { type: "number", minimum: 0, maximum: 100 },
                  scamType: { type: "string" },
                  reasons: { type: "array", items: { type: "string" } },
                  actions: { type: "array", items: { type: "string" } },
                },
                required: ["riskLevel", "confidence", "scamType", "reasons", "actions"],
                additionalProperties: false,
              },
            },
          },
        ],
        tool_choice: { type: "function", function: { name: "scan_result" } },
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
      // Fallback: try parsing content directly
      const content_str = data.choices?.[0]?.message?.content || "";
      result = JSON.parse(content_str);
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
