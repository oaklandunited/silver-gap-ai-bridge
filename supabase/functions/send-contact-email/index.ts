import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { createClient } from "npm:@supabase/supabase-js@2";
import { sendTemplateEmail } from "../_shared/transactional-email-templates/send-email.ts";
import { saveAndNotifyContact } from "./workflow.ts";

const EMAIL_REGEX = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  try {
    const body = await req.json();
    const honeypot = typeof body?.website === "string" ? body.website.trim() : "";
    if (honeypot) {
      return new Response(JSON.stringify({ ok: true }), {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const firstName = typeof body?.firstName === "string" ? body.firstName.trim() : "";
    const lastName = typeof body?.lastName === "string" ? body.lastName.trim() : "";
    const email = typeof body?.email === "string" ? body.email.trim() : "";
    const message = typeof body?.message === "string" ? body.message.trim() : "";

    if (!firstName || firstName.length > 100 || !lastName || lastName.length > 100) {
      return new Response(JSON.stringify({ error: "Please enter your first and last name." }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    if (!EMAIL_REGEX.test(email) || email.length > 255) {
      return new Response(JSON.stringify({ error: "Please enter a valid email address." }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    if (!message || message.length > 1000) {
      return new Response(JSON.stringify({ error: "Please enter a message under 1,000 characters." }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const submissionId = body?.submissionId ?? crypto.randomUUID();
    if (typeof submissionId !== "string" || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(submissionId)) {
      return new Response(JSON.stringify({ error: "Invalid submission ID" }), { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }
    const url = Deno.env.get("SUPABASE_URL");
    const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!url || !key) throw new Error("Contact messages temporarily unavailable");
    const db = createClient(url, key);
    const result = await saveAndNotifyContact(async () => {
      const { data: existing, error: lookupError } = await db.from("contact_submissions").select("first_name,last_name,email,message").eq("id", submissionId).maybeSingle();
      if (lookupError) throw new Error("Could not save message");
      if (existing) {
        if (existing.first_name !== firstName || existing.last_name !== lastName || existing.email !== email || existing.message !== message) throw new Error("Please refresh and try again");
        return;
      }
      const { error } = await db.from("contact_submissions").insert({ id: submissionId, first_name: firstName, last_name: lastName, email, message });
      if (error) throw new Error("Could not save message");
    }, async () => {
      const notification = await sendTemplateEmail("contact-notification", "info@thesilvergap.com", {
        templateData: { name: `${firstName} ${lastName}`, email, message }, replyTo: email,
        idempotencyKey: `contact-notification-${submissionId}`,
      });
      const { error } = await db.from("contact_submissions").update({ email_sent: notification.sent }).eq("id", submissionId);
      if (error) console.error("Could not update contact notification status");
      return notification.sent;
    });

    return new Response(JSON.stringify({ ok: true, sent: result.sent }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    console.error("send-contact-email error:", message);
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});