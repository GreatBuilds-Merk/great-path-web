"use client";

import { useState } from "react";
import Link from "next/link";
import { BRAND, AUDIT } from "@/lib/brand";
import { sendLead } from "@/lib/leadClient";

const MAX = AUDIT.questions.reduce((sum, q) => sum + Math.max(...q.opts.map((o) => o.v)), 0);

function buildResult(answers) {
  const score = AUDIT.questions.reduce((s, q) => s + (answers[q.id] ?? 0), 0);
  const tier = AUDIT.tiers.find((t) => score >= t.min);

  // The three questions where the owner scored lowest become the three next steps.
  const steps = AUDIT.questions
    .map((q, i) => ({ id: q.id, v: answers[q.id] ?? 0, i }))
    .sort((a, b) => a.v - b.v || a.i - b.i)
    .slice(0, 3)
    .map((x) => AUDIT.steps[x.id]);

  return { score, tier, steps };
}

export default function AuditForm() {
  const [answers, setAnswers] = useState({}); // id -> value
  const [labels, setLabels] = useState({}); // id -> text, for the email to Dan
  const [state, setState] = useState("idle"); // idle | sending | done
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  function pick(q, opt) {
    setAnswers((a) => ({ ...a, [q.id]: opt.v }));
    setLabels((l) => ({ ...l, [q.id]: opt.t }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    const f = new FormData(e.currentTarget);

    const missing = AUDIT.questions.some((q) => answers[q.id] === undefined);
    if (missing) {
      setError("Please answer all five questions.");
      return;
    }
    if (!f.get("name") || !f.get("email")) {
      setError("Please add your name and email so I can send your results.");
      return;
    }

    const r = buildResult(answers);
    setState("sending");
    await sendLead({
      type: "audit",
      name: f.get("name"),
      email: f.get("email"),
      business: f.get("business"),
      businessType: f.get("businessType"),
      revenue: f.get("revenue"),
      website: f.get("website"), // honeypot
      score: r.score,
      max: MAX,
      result: r.tier.title,
      answers: AUDIT.questions.map((q) => ({ q: q.q, a: labels[q.id] })),
    });
    // The result is shown whether or not the email went through.
    setResult({ ...r, under: f.get("revenue") === AUDIT.revenue[0] });
    setState("done");
  }

  if (state === "done" && result) {
    return (
      <div className="stack">
        <div className="card" style={{ borderColor: "var(--gold)", borderWidth: 2 }}>
          <div className="eyebrow">
            Your score: {result.score} out of {MAX}
          </div>
          <h2 style={{ marginTop: 8, fontSize: "clamp(28px,5vw,38px)" }}>{result.tier.title}</h2>
          <p className="lead" style={{ marginTop: 10 }}>
            {result.tier.body}
          </p>
        </div>

        <div className="card">
          <h3>The three moves I would make first</h3>
          <ol style={{ marginTop: 12, paddingLeft: 20 }} className="stack-sm">
            {result.steps.map((s) => (
              <li key={s} style={{ color: "var(--ink)" }}>
                {s}
              </li>
            ))}
          </ol>
        </div>

        <div className="card band-cool-card">
          <h3>Want help with these?</h3>
          <p style={{ marginTop: 8 }}>
            {result.under
              ? "Take these first steps on your own. When the business is closer to $400K, come back and we will build on them together."
              : `Book a ${BRAND.callMinutes} minute call and we will pick the one with the biggest payoff and make a plan.`}
          </p>
          <div className="btn-row" style={{ marginTop: 14 }}>
            {!result.under && (
              <a href={BRAND.bookingUrl} className="btn btn-gold">
                {BRAND.callLabel}
              </a>
            )}
            <Link href="/guided-path" className="btn btn-ghost">
              See how Guided Path works
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="form" noValidate>
      {AUDIT.questions.map((q, i) => (
        <fieldset key={q.id} className="quiz-q">
          <legend>
            <span className="n">{i + 1}</span> {q.q}
          </legend>
          <div className="opts">
            {q.opts.map((o) => (
              <label key={o.t} className={`opt${answers[q.id] === o.v && labels[q.id] === o.t ? " on" : ""}`}>
                <input
                  type="radio"
                  name={q.id}
                  checked={labels[q.id] === o.t}
                  onChange={() => pick(q, o)}
                />
                <span>{o.t}</span>
              </label>
            ))}
          </div>
        </fieldset>
      ))}

      <h3 style={{ marginTop: 10 }}>Where should I send your results?</h3>
      <div className="field">
        <label htmlFor="name">Your name</label>
        <input id="name" name="name" type="text" autoComplete="name" required />
      </div>
      <div className="field">
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" autoComplete="email" required />
      </div>
      <div className="field">
        <label htmlFor="business">Business name (optional)</label>
        <input id="business" name="business" type="text" autoComplete="organization" />
      </div>
      <div className="field">
        <label htmlFor="businessType">Type of business (optional)</label>
        <select id="businessType" name="businessType" defaultValue="">
          <option value="">Choose one</option>
          {AUDIT.businessTypes.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="revenue">Roughly how much revenue per year? (optional)</label>
        <select id="revenue" name="revenue" defaultValue="">
          <option value="">Choose one</option>
          {AUDIT.revenue.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      <div className="hp" aria-hidden="true">
        <label htmlFor="website">Leave this empty</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {error && <p className="form-error">{error}</p>}

      <button type="submit" className="btn btn-gold btn-lg" disabled={state === "sending"}>
        {state === "sending" ? "Working it out..." : "Show my results"}
      </button>
      <p className="small">
        Your answers go to Dan only. See the{" "}
        <Link href="/privacy" style={{ color: "var(--navy)", fontWeight: 700 }}>
          privacy policy
        </Link>
        .
      </p>
    </form>
  );
}
