import Link from "next/link";
import { BRAND, GUIDED_PATH as G } from "@/lib/brand";
import Icon from "@/components/Icon";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import PricingNote from "@/components/PricingNote";

export const metadata = {
  title: "Guided Path",
  description:
    "Ongoing small business consulting with AI where it helps and a real person where it matters. You stay behind the wheel, and I keep you on the road.",
};

export default function GuidedPath() {
  return (
    <>
      <PageHero eyebrow={G.hero.eyebrow} title={G.hero.headline} sub={G.hero.sub}>
        <div className="btn-row" style={{ marginTop: 26 }}>
          <a href={BRAND.bookingUrl} className="btn btn-gold btn-lg">
            {BRAND.callLabel}
          </a>
          <Link href="/pricing" className="btn btn-ghost-light btn-lg">
            See pricing
          </Link>
        </div>
      </PageHero>

      <section>
        <div className="wrap narrow">
          <div className="eyebrow">{G.what.eyebrow}</div>
          <h2 style={{ marginTop: 8 }}>{G.what.headline}</h2>
          <div className="stack" style={{ marginTop: 18 }}>
            {G.what.body.map((p) => (
              <p key={p} className="lead">
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="band-cool">
        <div className="wrap">
          <div className="section-head center">
            <div className="eyebrow">Who does what</div>
            <h2>Three seats in the car.</h2>
          </div>
          <div className="grid cols-3" style={{ marginTop: 28 }}>
            {G.roles.map((r) => (
              <div className="card" key={r.label}>
                <span className="tag">{r.label}</span>
                <h3>{r.title}</h3>
                <p>{r.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="section-head center">
            <div className="eyebrow">What a year looks like</div>
            <h2>A steady pace, with checkpoints.</h2>
          </div>
          <div className="grid cols-4" style={{ marginTop: 28 }}>
            {G.timeline.map((t) => (
              <div className="step" key={t.n}>
                <span className="n">{t.n}</span>
                <h3>{t.title}</h3>
                <p>{t.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band-alt">
        <div className="wrap narrow">
          <h2>What is included</h2>
          <ul className="includes" style={{ marginTop: 18 }}>
            {G.included.map((i) => (
              <li key={i}>
                <Icon name="check" size={17} /> {i}
              </li>
            ))}
          </ul>
          <p className="small" style={{ marginTop: 14 }}>
            Exactly how hands-on it gets depends on your business, and we settle that on the call.
          </p>
        </div>
      </section>

      <section>
        <div className="wrap narrow">
          <h2>{G.sample.title}</h2>
          <p className="small" style={{ marginTop: 6 }}>
            {G.sample.sub}
          </p>
          <div className="card" style={{ marginTop: 18 }}>
            {G.sample.rows.map((r) => (
              <div className="plan-row" key={r.when}>
                <span className="when">{r.when}</span>
                <span>{r.what}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band-cool">
        <div className="wrap narrow">
          <div className="grid cols-2">
            <div>
              <h3>Good fit if</h3>
              <ul className="fit-list fit-yes" style={{ marginTop: 14 }}>
                {G.fit.yes.map((t) => (
                  <li key={t}>
                    <span className="mk">
                      <Icon name="check" size={17} />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Not a fit if</h3>
              <ul className="fit-list fit-no" style={{ marginTop: 14 }}>
                {G.fit.no.map((t) => (
                  <li key={t}>
                    <span className="mk">
                      <Icon name="x" size={17} />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p style={{ marginTop: 22 }}>
            Not sure where you stand?{" "}
            <Link href="/ai-readiness" style={{ color: "var(--navy)", fontWeight: 700 }}>
              Try the free AI Readiness Audit
            </Link>
            .
          </p>
        </div>
      </section>

      <PricingNote />
      <CtaBand />
    </>
  );
}
