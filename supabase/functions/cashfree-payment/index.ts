import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response(null, { headers: corsHeaders });

  try {
    const { customer_name, customer_email, customer_phone, user_id } = await req.json();

    if (!customer_name || !customer_email || !customer_phone || !user_id) {
      return new Response(JSON.stringify({ error: "Missing required fields" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const CASHFREE_APP_ID = Deno.env.get("CASHFREE_APP_ID");
    const CASHFREE_SECRET_KEY = Deno.env.get("CASHFREE_SECRET_KEY");

    if (!CASHFREE_APP_ID || !CASHFREE_SECRET_KEY) {
      return new Response(JSON.stringify({ error: "Payment gateway not configured. Please contact support." }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const orderId = `PRO_${user_id.substring(0, 8)}_${Date.now()}`;

    // Cashfree Production API (change to sandbox for testing)
    const cashfreeUrl = "https://sandbox.cashfree.com/pg/orders";

    const orderPayload = {
      order_id: orderId,
      order_amount: 499,
      order_currency: "INR",
      customer_details: {
        customer_id: user_id,
        customer_name,
        customer_email,
        customer_phone,
      },
      order_meta: {
        return_url: `${req.headers.get("origin") || "https://safe-x-shield.lovable.app"}/dashboard/settings?payment=success&order_id=${orderId}`,
      },
      order_note: "Safe X Pro Plan - Monthly",
    };

    const response = await fetch(cashfreeUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-client-id": CASHFREE_APP_ID,
        "x-client-secret": CASHFREE_SECRET_KEY,
        "x-api-version": "2023-08-01",
      },
      body: JSON.stringify(orderPayload),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("Cashfree error:", data);
      return new Response(JSON.stringify({ error: data.message || "Failed to create payment order" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify({
      order_id: data.order_id,
      payment_link: data.payment_link,
      payment_session_id: data.payment_session_id,
    }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("Payment error:", e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
