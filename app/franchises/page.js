import { BRAND, FRANCHISE as F } from "@/lib/brand";
import Link from "next/link";
import Icon from "@/components/Icon";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";

export const metadata = {
  title: "Franchises & Multi-Unit",
  description:
    "A hands-on consulting program for franchise systems and multi-unit operators, offered as an advisor program or priced per unit.",
};

export default function Franchises() {
  return (
    <>
      <PageHero eyebrow={F.hero.eyebrow} title={F.hero.headline} sub={F.hero.sub}>
        <div className="btn-row" style={{ marginTop: 26 }}>
          <a href={BRAND.bookingUrl} className="btn btn-gold btn-lg">
            {F.cta.button}
          </a>
        </div>
      </PageHero>

      <section>
        <div className="wrap">
          <div className="section-head center">
            <div className="eyebrow">{F.problem.eyebrow}</div>
            <h2>{F.problem.headline}</h2>
          </div>
          <div className="grid cols-3" style={{ marginTop: 28 }}>
            {F.problem.cards.map((c) => (
              <div className="card" key={c.title}>
                <span className="ico navy">
                  <Icon name={c.icon} size={22} />
                </span>
                <h3 style={{ marginTop: 14 }}>{c.title}</h3>
                <p style={{ marginTop: 6 }}>{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band-cool">
        <div className="wrap">
          <div className="section-head center">
            <div className="eyebrow">{F.models.eyebrow}</div>
            <h2>{F.models.headline}</h2>
          </div>
          <div className="grid cols-2" style={{ marginTop: 28 }}>
            {F.models.cards.map((c) => (
              <div className="card" key={c.title}>
                <span className="tag">{c.badge}</span>
                <h3>{c.title}</h3>
                <p style={{ marginTop: 6 }}>{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="section-head center">
            <div className="eyebrow">{F.why.eyebrow}</div>
            <h2>{F.why.headline}</h2>
          </div>
          <div className="grid cols-3" style={{ marginTop: 28 }}>
            {F.why.cards.map((c) => (
              <div className="card" key={c.title}>
                <h3>{c.title}</h3>
                <p style={{ marginTop: 6 }}>{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band-alt">
        <div className="wrap narrow" style={{ textAlign: "center" }}>
          <div className="eyebrow">Pricing</div>
          <p className="lead" style={{ marginTop: 10 }}>
            {F.pricing}
          </p>
          <div className="btn-row" style={{ marginTop: 18, justifyContent: "center" }}>
            <Link href="/pricing" className="btn btn-ghost">
              See standard pricing
            </Link>
          </div>
        </div>
      </section>

      <CtaBand headline={F.cta.headline} sub={F.cta.sub} button={F.cta.button} />
    </>
  );
}
