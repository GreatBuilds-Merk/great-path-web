import Link from "next/link";
import { BRAND, RESTAURANTS_RETAIL as R } from "@/lib/brand";
import Icon from "@/components/Icon";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import PricingNote from "@/components/PricingNote";

export const metadata = {
  title: "Restaurant & Retail Consulting",
  description:
    "Inventory, ordering, labor, social media, and marketing help for restaurants and retail shops, from a shop owner who uses the same tools.",
};

export default function RestaurantsRetail() {
  return (
    <>
      <PageHero eyebrow={R.hero.eyebrow} title={R.hero.headline} sub={R.hero.sub}>
        <div className="btn-row" style={{ marginTop: 26 }}>
          <a href={BRAND.bookingUrl} className="btn btn-gold btn-lg">
            {BRAND.callLabel}
          </a>
        </div>
      </PageHero>

      <section>
        <div className="wrap">
          <div className="section-head center">
            <div className="eyebrow">Systems</div>
            <h2>Get the back of house under control.</h2>
          </div>
          <div className="grid cols-3" style={{ marginTop: 28 }}>
            {R.systems.map((s) => (
              <div className="card" key={s.title}>
                <span className="ico teal">
                  <Icon name={s.icon} size={22} />
                </span>
                <h3 style={{ marginTop: 14 }}>{s.title}</h3>
                <p style={{ marginTop: 6 }}>{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band-cool">
        <div className="wrap narrow">
          <div className="eyebrow">{R.marketing.eyebrow}</div>
          <h2 style={{ marginTop: 8 }}>{R.marketing.headline}</h2>
          <div className="stack" style={{ marginTop: 16 }}>
            {R.marketing.body.map((p) => (
              <p key={p} className="lead">
                {p}
              </p>
            ))}
          </div>
          <ul className="includes" style={{ marginTop: 18 }}>
            {R.marketing.points.map((p) => (
              <li key={p}>
                <Icon name="check" size={17} /> {p}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section>
        <div className="wrap narrow">
          <div className="eyebrow">What your first 90 days look like</div>
          <h2 style={{ marginTop: 8 }}>Fix the biggest leak, then build the habit.</h2>
          <div className="card" style={{ marginTop: 20 }}>
            {R.plan.map((r) => (
              <div className="plan-row" key={r.when}>
                <span className="when">{r.when}</span>
                <span>{r.what}</span>
              </div>
            ))}
          </div>
          <p className="small" style={{ marginTop: 14 }}>
            {R.fitNote}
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
