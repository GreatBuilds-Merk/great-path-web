// ============================================================================
// POST /api/lead
//
// Receives the Apply form and the AI Readiness Audit, and emails the details to
// Dan through Resend's REST API. No extra dependency.
//
// Needs these env vars (Vercel -> Settings -> Environment Variables):
//   RESEND_API_KEY   from resend.com
//   EMAIL_FROM       e.g. "Great Path Advisors <success@greatpathadvisors.com>"
//                    (the domain must be verified in Resend first)
//   LEAD_TO          optional. Defaults to dan@greatpathadvisors.com
//
// Without RESEND_API_KEY the route answers 503 { reason: "not_configured" } and
// the site falls back to showing the booking link and Dan's email address, so no
// visitor is ever left at a dead end.
// ============================================================================

import { NextResponse } from "next/server";

export const runtime = "nodejs";

const clip = (v, n) => String(v ?? "").trim().slice(0, n);
const emailOk = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, reason: "bad_request" }, { status: 400 });
  }

  // Honeypot. Real people never fill this. Pretend success so bots move on.
  if (body.website) return NextResponse.json({ ok: true });

  const type = body.type === "audit" ? "audit" : "apply";
  const name = clip(body.name, 120);
  const email = clip(body.email, 200);
  const business = clip(body.business, 160);
  const businessType = clip(body.businessType, 80);
  const revenue = clip(body.revenue, 60);
  const message = clip(body.message, 2000);

  if (!name || !emailOk(email)) {
    return NextResponse.json({ ok: false, reason: "invalid" }, { status: 400 });
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    return NextResponse.json({ ok: false, reason: "not_configured" }, { status: 503 });
  }

  const lines = [
    type === "audit" ? "AI READINESS AUDIT" : "APPLY / CONTACT FORM",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    `Business: ${business}`,
    `Type: ${businessType}`,
    `Revenue: ${revenue}`,
  ];

  if (type === "audit") {
    lines.push("", `Score: ${clip(body.score, 10)} out of ${clip(body.max, 10)}`);
    lines.push(`Result: ${clip(body.result, 120)}`);
    if (Array.isArray(body.answers)) {
      lines.push("", "Answers:");
      for (const a of body.answers.slice(0, 12)) {
        lines.push(`- ${clip(a.q, 200)} => ${clip(a.a, 120)}`);
      }
    }
  } else {
    lines.push("", "What they want fixed:", message || "(left blank)");
    lines.push("", `Routed as: ${body.fit ? "good fit, shown booking link" : "not yet, shown audit link"}`);
  }

  const from = process.env.EMAIL_FROM || "Great Path Advisors <success@greatpathadvisors.com>";
  const to = process.env.LEAD_TO || "dan@greatpathadvisors.com";

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `${type === "audit" ? "Audit" : "New inquiry"}: ${name}${business ? ` (${business})` : ""}`,
        text: lines.join("\n"),
      }),
    });

    if (!res.ok) {
      return NextResponse.json({ ok: false, reason: "send_failed" }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, reason: "send_failed" }, { status: 502 });
  }
}
