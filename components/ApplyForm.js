"use client";

import { useState } from "react";
import Link from "next/link";
import { BRAND, AUDIT } from "@/lib/brand";
import { sendLead } from "@/lib/leadClient";
import CalendlyInline from "./CalendlyInline";

// Short intake. Good fits (revenue $400K and up) go straight to the booking
// calendar. Under $400K gets a friendly "not yet" and a pointer to the free audit.

const UNDER = AUDIT.revenue[0]; // "Under $400K"

export default function ApplyForm() {
  const [state, setState] = useState("idle"); // idle | sending | done
  const [fit, setFit] = useState(true);
  const [sent, setSent] = useState(true);
  const [error, setError] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    const f = new FormData(e.currentTarget);
    const payload = {
      type: "apply",
      name: f.get("name"),
      email: f.get("email"),
      business: f.get("business"),
      businessType: f.get("businessType"),
      revenue: f.get("revenue"),
      message: f.get("message"),
      website: f.get("website"), // honeypot
    };
    if (!payload.name || !payload.email || !payload.revenue || !payload.businessType) {
      setError("Please fill in your name, email, business type, and revenue range.");
      return;
    }
    const isFit = payload.revenue !== UNDER;
    payload.fit = isFit;
    setState("sending");
    const res = await sendLead(payload);
    setFit(isFit);
    setSent(res.ok);
    setState("done");
  }

  if (state === "done") {
    return (
      <div className="stack">
        {fit ? (
          <>
            <div className="notice">
              <strong>Thanks. Pick a time below.</strong>
              <p style={{ marginTop: 6 }}>
                Your business looks like a good fit for a conversation. It is {BRAND.callMinutes}{" "}
                minutes, no prep.
              </p>
            </div>
            <CalendlyInline />
          </>
        ) : (
          <div className="notice">
            <strong>Not yet, and that is okay.</strong>
            <p style={{ marginTop: 6 }}>
              Guided Path works best for businesses doing roughly $400K and up, where the numbers
              leave room for the fees to pay for themselves. A better first step is the free AI
              Readiness Audit. It takes about 3 minutes and shows you where to start.
            </p>
            <div className="btn-row" style={{ marginTop: 14 }}>
              <Link href="/ai-readiness" className="btn btn-primary">
                Take the free audit
              </Link>
            </div>
          </div>
        )}
        {!sent && (
          <p className="small">
            We could not send your details automatically. Please also email{" "}
            <a href={`mailto:${BRAND.emailDan}`} style={{ color: "var(--navy)", fontWeight: 700 }}>
              {BRAND.emailDan}
            </a>{" "}
            so nothing gets lost.
          </p>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="form" noValidate>
      <div className="field">
        <label htmlFor="name">Your name</label>
        <input id="name" name="name" type="text" autoComplete="name" required />
      </div>
      <div className="field">
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" autoComplete="email" required />
      </div>
      <div className="field">
        <label htmlFor="business">Business name</label>
        <input id="business" name="business" type="text" autoComplete="organization" />
      </div>
      <div className="field">
        <label htmlFor="businessType">What kind of business?</label>
        <select id="businessType" name="businessType" required defaultValue="">
          <option value="" disabled>
            Choose one
          </option>
          {AUDIT.businessTypes.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="revenue">Roughly how much revenue per year?</label>
        <select id="revenue" name="revenue" required defaultValue="">
          <option value="" disabled>
            Choose one
          </option>
          {AUDIT.revenue.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="message">What is the one thing you most want fixed?</label>
        <textarea id="message" name="message" rows={4} />
      </div>

      {/* honeypot: hidden from people, bots fill it in */}
      <div className="hp" aria-hidden="true">
        <label htmlFor="website">Leave this empty</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {error && <p className="form-error">{error}</p>}

      <button type="submit" className="btn btn-gold btn-lg" disabled={state === "sending"}>
        {state === "sending" ? "Sending..." : "Continue"}
      </button>
      <p className="small">
        I read every one of these myself. Your details go to Dan only. See the{" "}
        <Link href="/privacy" style={{ color: "var(--navy)", fontWeight: 700 }}>
          privacy policy
        </Link>
        .
      </p>
    </form>
  );
}
