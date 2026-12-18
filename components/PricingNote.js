import Link from "next/link";
import { GUIDED, BRAND } from "@/lib/brand";

// Short pricing card used on the offer and industry pages. Always links to /pricing.
export default function PricingNote() {
  return (
    <section className="band-cool">
      <div className="wrap narrow">
        <div
          className="card"
          style={{ borderColor: "var(--gold)", borderWidth: 2, textAlign: "center" }}
        >
          <div className="eyebrow">{BRAND.priceLine}</div>
          <p
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              color: "var(--navy-ink)",
              fontSize: "clamp(28px,5vw,40px)",
              lineHeight: 1.1,
              margin: "10px 0",
            }}
          >
            Guided Path: {GUIDED.monthlyLabel}
          </p>
          <p style={{ color: "var(--muted)" }}>
            Set by the size of your business and how complex your data is. One-time setup of{" "}
            {GUIDED.setupLabel}. Pay for the year and save {GUIDED.discountPct}% on the monthly
            fee.
          </p>
          <div className="btn-row" style={{ marginTop: 18, justifyContent: "center" }}>
            <Link href="/pricing" className="btn btn-primary">
              See full pricing
            </Link>
            <a href={BRAND.bookingUrl} className="btn btn-ghost">
              {BRAND.callLabel}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
