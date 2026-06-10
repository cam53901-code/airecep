import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js";

// ──────────────────────────────────────────────
// Supabase client (service role for DB writes)
// ──────────────────────────────────────────────
const supabase = createClient(
  Deno.env.get("SUPABASE_URL")!,
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
);

// ──────────────────────────────────────────────
// Twilio SMS helper
// ──────────────────────────────────────────────
async function sendSms(to: string, body: string): Promise<boolean> {
  const accountSid = Deno.env.get("TWILIO_ACCOUNT_SID");
  const authToken  = Deno.env.get("TWILIO_AUTH_TOKEN");
  const fromNumber = Deno.env.get("TWILIO_FROM_NUMBER");

  // If Twilio is not configured, log + simulate
  if (!accountSid || !authToken || !fromNumber) {
    console.log(`[SMS Simulation] To: ${to}, Body: ${body}`);
    return true;
  }

  const twilioUrl = `https://api.twilio.com/2010-04-01/Accounts/${accountSid}/Messages.json`;
  const encoded = new URLSearchParams({ To: to, From: fromNumber, Body: body });

  try {
    const res = await fetch(twilioUrl, {
      method: "POST",
      headers: {
        "Authorization": "Basic " + btoa(`${accountSid}:${authToken}`),
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: encoded,
    });
    const result = await res.json();
    if (!res.ok) {
      console.error("[Twilio Error]", result.message);
      return false;
    }
    console.log("[Twilio] Sent SID:", result.sid);
    return true;
  } catch (err) {
    console.error("[Twilio Network Error]", err.message);
    return false;
  }
}

// ──────────────────────────────────────────────
// Call-outcome helpers
// ──────────────────────────────────────────────
function wasBooked(summary: string, analysis: any): boolean {
  const text = (summary || "").toLowerCase();
  const keywords = ["book", "schedule", "appointment", "confirmed", "set up", "visit"];
  if (keywords.some((k) => text.includes(k))) return true;
  // Also check structured analysis data if present
  if (analysis?.structured?.appointment_booked === true) return true;
  return false;
}

function getThankYouSms(): string {
  return (
    "Hi from Cameron's Plumbing! Thanks for booking with us — we've got you scheduled. " +
    "If you need to reschedule or have questions, just reply to this text and we'll help out!"
  );
}

function getReEngagementSms(): string {
  return (
    "Hi from Cameron's Plumbing! We noticed you called earlier but didn't book. " +
    "No worries — if you still need plumbing help, reply here or call us back anytime."
  );
}

// ──────────────────────────────────────────────
// Handler
// ──────────────────────────────────────────────
Deno.serve(async (req) => {
  try {
    const message = await req.json();

    // Only process end-of-call reports from Vapi
    if (message.type !== "end-of-call-report") {
      return new Response(JSON.stringify({ status: "ignored", reason: "not end-of-call-report" }), {
        headers: { "Content-Type": "application/json" },
      });
    }

    const { call, transcript, summary, analysis } = message;
    const customerNumber = call?.customer?.number || call?.customerNumber || "unknown";
    const duration = call?.duration || 0;
    const sentiment = analysis?.sentiment || "";

    // 1. Determine if a booking was made
    const booked = wasBooked(summary, analysis);
    const smsBody = booked ? getThankYouSms() : getReEngagementSms();

    // 2. Log the call (insert into call_logs)
    const { data: callLog, error: logError } = await supabase
      .from("call_logs")
      .insert({
        caller_number: customerNumber,
        transcript: transcript || "",
        summary: summary || "",
        sentiment,
        duration,
        sms_status: "pending",
        sms_body: smsBody,
      })
      .select()
      .single();

    if (logError) {
      console.error("[DB Insert Error]", logError);
      throw new Error(`Failed to log call: ${logError.message}`);
    }

    // 3. Send SMS
    const smsOk = await sendSms(customerNumber, smsBody);

    // 4. Update call_log with SMS outcome
    await supabase
      .from("call_logs")
      .update({
        sms_status: smsOk ? "sent" : "failed",
        sms_sent_at: smsOk ? new Date().toISOString() : null,
      })
      .eq("id", callLog.id);

    console.log(
      `[Call Processed] ${customerNumber} | booked=${booked} | sms=${smsOk ? "sent" : "failed"}`
    );

    return new Response(JSON.stringify({ status: "ok", booked, sms_sent: smsOk }), {
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("[Webhook Error]", err.message);
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
});