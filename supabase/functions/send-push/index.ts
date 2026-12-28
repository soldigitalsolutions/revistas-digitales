import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return Response.json({ error: "Method not allowed" }, { status: 405, headers: corsHeaders });
  }

  try {
    const appId = Deno.env.get("ONESIGNAL_APP_ID");
    const restApiKey = Deno.env.get("ONESIGNAL_REST_API_KEY");
    if (!appId || !restApiKey) {
      return Response.json(
        { error: "Faltan secretos ONESIGNAL_APP_ID o ONESIGNAL_REST_API_KEY" },
        { status: 500, headers: corsHeaders },
      );
    }

    const body = await req.json();
    const title = typeof body.title === "string" ? body.title.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";
    const url = typeof body.url === "string" ? body.url.trim() : "";

    if (!title || !message) {
      return Response.json({ error: "title y message son requeridos" }, { status: 400, headers: corsHeaders });
    }

    const payload: Record<string, unknown> = {
      app_id: appId,
      included_segments: ["Subscribed Users"],
      headings: { en: title },
      contents: { en: message },
    };
    if (url) payload.url = url;

    const response = await fetch("https://onesignal.com/api/v1/notifications", {
      method: "POST",
      headers: {
        "Authorization": `Basic ${restApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
    const result = await response.json();

    if (!response.ok) {
      return Response.json(
        { error: "OneSignal rechazó el envío", status: response.status, result },
        { status: 502, headers: corsHeaders },
      );
    }

    return Response.json({ ok: true, result }, { headers: corsHeaders });
  } catch (error) {
    return Response.json(
      { error: error instanceof Error ? error.message : "Error inesperado" },
      { status: 500, headers: corsHeaders },
    );
  }
});
