import Link from "next/link";
import { BRAND, HOME_SERVICES as H } from "@/lib/brand";
import Icon from "@/components/Icon";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import PricingNote from "@/components/PricingNote";

export const metadata = {
  title: "Home Services Consulting",
  description:
    "AI and systems consulting for HVAC, plumbing, electrical, roofing, landscaping, cleaning, and auto businesses. Fewer missed calls, better quotes, more profit per job.",
};

export default function HomeServices() {
  return (
    <>
      <PageHero eyebrow={H.hero.eyebrow} title={H.hero.headline} sub={H.hero.sub}>
        <div className="btn-row" style={{ marginTop: 26 }}>
          <a href={BRAND.bookingUrl} className="btn btn-gold btn-lg">
            {BRAND.callLabel}
          </a>
        </div>
      </PageHero>

      <section style={{ paddingBottom: 0 }}>
        <div className="wrap narrow">
          <div className="eyebrow">Who this covers</div>
          <div className="pills" style={{ marginTop: 12 }}>
            {H.who.map((w) => (
              <span className="pill" key={w}>
                {w}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="section-head center">
            <div className="eyebrow">Where the money leaks</div>
            <h2>Six places I look first.</h2>
          </div>
          <div className="grid cols-3" style={{ marginTop: 28 }}>
            {H.problems.map((p) => (
              <div className="card" key={p.title}>
                <span className="ico navy">
                  <Icon name={p.icon} size={22} />
                </span>
                <h3 style={{ marginTop: 14 }}>{p.title}</h3>
                <p style={{ marginTop: 6 }}>{p.body}</p>
                <p style={{ marginTop: 10, fontWeight: 600, color: "var(--navy-ink)" }}>
                  The fix: {p.fix}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band-cool">
        <div className="wrap narrow">
          <div className="eyebrow">What your first 90 days look like</div>
          <h2 style={{ marginTop: 8 }}>Quick wins first, then the bigger levers.</h2>
          <div className="card" style={{ marginTop: 20 }}>
            {H.plan.map((r) => (
              <div className="plan-row" key={r.when}>
                <span className="when">{r.when}</span>
                <span>{r.what}</span>
              </div>
            ))}
          </div>
          <p className="small" style={{ marginTop: 14 }}>
            {H.fitNote}
          </p>
          <div className="btn-row" style={{ marginTop: 18 }}>
            <Link href="/guided-path" className="btn btn-ghost">
              How Guided Path works
            </Link>
          </div>
        </div>
      </section>

      <PricingNote />
      <CtaBand />
    </>
  );
}
