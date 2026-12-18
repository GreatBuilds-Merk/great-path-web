import Link from "next/link";
import {
  BRAND,
  GUIDED,
  EXIT_PRICING,
  PRICE_DRIVERS,
  BILLING_NOTES,
  GUIDED_PATH,
  FAQ,
} from "@/lib/brand";
import Icon from "@/components/Icon";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";

export const metadata = {
  title: "Pricing",
  description: `Guided Path runs ${GUIDED.monthlyLabel} with a one-time setup of ${GUIDED.setupLabel}. Month to month, and ${GUIDED.discountPct}% off the monthly fee when you pay for the year.`,
};

export default function Pricing() {
  const priceFaqs = FAQ.filter((f) => ["What does it cost?", "Is there a contract?"].includes(f.q));

  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title={BRAND.priceLine}
        sub="One clear program, priced by the size and complexity of your business. No surprises after the call."
      />

      <section>
        <div className="wrap">
          <div className="grid cols-3" style={{ alignItems: "stretch" }}>
            <div className="card price-card featured">
              <span className="badge">Most popular</span>
              <h3>Guided Path</h3>
              <p className="small">Ongoing consulting, month to month</p>
              <div className="price" style={{ marginTop: 14, fontSize: 32, lineHeight: 1.15 }}>
                {GUIDED.monthlyLabel}
              </div>
              <p className="small" style={{ marginTop: 4 }}>
                plus a one-time setup of {GUIDED.setupLabel}
              </p>
              <ul className="includes" style={{ marginTop: 16 }}>
                {GUIDED_PATH.included.map((i) => (
                  <li key={i}>
                    <Icon name="check" size={17} /> {i}
                  </li>
                ))}
              </ul>
              <div className="btn-row" style={{ marginTop: 18 }}>
                <a href={BRAND.bookingUrl} className="btn btn-gold btn-block">
                  {BRAND.callLabel}
                </a>
              </div>
            </div>

            <div className="card price-card">
              <h3>Exit Path</h3>
              <p className="small">Get ready to sell</p>
              <div className="price" style={{ marginTop: 14, fontSize: 32, lineHeight: 1.15 }}>
                {EXIT_PRICING.label}
              </div>
              <p className="small" style={{ marginTop: 4 }}>
                depending on business size and how organized your data is
              </p>
              <p style={{ marginTop: 16 }}>
                A twelve month readiness program for owners planning to sell in the next one to
                three years.
              </p>
              <div className="btn-row" style={{ marginTop: 18 }}>
                <Link href="/paths/exit" className="btn btn-ghost btn-block">
                  See Exit Path
                </Link>
              </div>
            </div>

            <div className="card price-card">
              <h3>AI Readiness Audit</h3>
              <p className="small">A quick self-check</p>
              <div className="price" style={{ marginTop: 14, fontSize: 32, lineHeight: 1.15 }}>
                Free
              </div>
              <p className="small" style={{ marginTop: 4 }}>
                about 3 minutes
              </p>
              <p style={{ marginTop: 16 }}>
                Five questions, a short score, and the three moves I would make first.
              </p>
              <div className="btn-row" style={{ marginTop: 18 }}>
                <Link href="/ai-readiness" className="btn btn-ghost btn-block">
                  Take the audit
                </Link>
              </div>
            </div>
          </div>

          <p className="small" style={{ textAlign: "center", marginTop: 20 }}>
            Running several locations or a franchise system?{" "}
            <Link href="/franchises" style={{ color: "var(--navy)", fontWeight: 700 }}>
              Franchise and multi-unit pricing is custom per unit
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="band-cool">
        <div className="wrap">
          <div className="section-head center">
            <div className="eyebrow">What sets your price</div>
            <h2>Where in the range you land.</h2>
            <p className="lead">
              I do not publish a price table, because two businesses of the same size can need very
              different amounts of work. Four things move the number.
            </p>
          </div>
          <div className="grid cols-4" style={{ marginTop: 28 }}>
            {PRICE_DRIVERS.map((d) => (
              <div className="card" key={d.title}>
                <h3>{d.title}</h3>
                <p style={{ marginTop: 6 }}>{d.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap narrow">
          <h2>Pay for the year, save {GUIDED.discountPct}%</h2>
          <p className="lead" style={{ marginTop: 12 }}>
            Prepay the year and the monthly fee drops {GUIDED.discountPct}%, which works out to
            about ${GUIDED.annualMonthlyLow.toLocaleString("en-US")} to $
            {GUIDED.annualMonthlyHigh.toLocaleString("en-US")} a month across the range. The
            discount applies to the monthly fee only, not to setup.
          </p>
        </div>
      </section>

      <section className="band-alt">
        <div className="wrap">
          <div className="section-head center">
            <h2>How billing works</h2>
          </div>
          <div className="grid cols-4" style={{ marginTop: 28 }}>
            {BILLING_NOTES.map((b) => (
              <div className="step" key={b.n}>
                <span className="n">{b.n}</span>
                <h3>{b.title}</h3>
                <p>{b.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap narrow">
          <h2>Common questions</h2>
          <div className="stack" style={{ marginTop: 20 }}>
            {priceFaqs.map((f) => (
              <div className="card" key={f.q}>
                <h3>{f.q}</h3>
                <p style={{ marginTop: 6 }}>{f.a}</p>
              </div>
            ))}
            <div className="card">
              <h3>What if it is not worth it for my business?</h3>
              <p style={{ marginTop: 6 }}>
                Then I will tell you on the first call. The point of the call is to find out
                honestly whether the numbers can work, and I would rather say no than take your
                money.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CtaBand headline="Want a number for your business?" />
    </>
  );
}
