import Link from "next/link";
import {
  BRAND,
  HERO,
  CREDENTIALS,
  PROBLEM,
  LANES,
  HOW_IT_WORKS,
  SPLIT,
  PRICING_TEASER,
  FOUNDER,
  FAQ,
  RESULTS_SLUGS,
} from "@/lib/brand";
import { getExample } from "@/lib/examples";
import Icon from "@/components/Icon";
import DanPhoto, { hasDanPhoto } from "@/components/DanPhoto";
import CtaBand from "@/components/CtaBand";

export default function Home() {
  const photo = hasDanPhoto();
  const samples = RESULTS_SLUGS.map(getExample).filter(Boolean);

  return (
    <>
      {/* HERO */}
      <section className="band-dark" style={{ paddingTop: 44 }}>
        <div className="wrap">
          <div
            className={photo ? "hero-grid" : ""}
            style={{ display: "grid", gap: 36, alignItems: "center" }}
          >
            <div>
              <div className="eyebrow" style={{ color: "var(--gold)" }}>
                {HERO.eyebrow}
              </div>
              <h1 style={{ marginTop: 14 }}>{HERO.headline}</h1>
              <p className="lead" style={{ marginTop: 16, maxWidth: 580 }}>
                {HERO.sub}
              </p>
              <div className="btn-row" style={{ marginTop: 26 }}>
                <a href={BRAND.bookingUrl} className="btn btn-gold btn-lg">
                  {BRAND.callLabel}
                </a>
                <a href="#how" className="btn btn-ghost-light btn-lg">
                  See how it works
                </a>
              </div>
              <ul
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "8px 20px",
                  marginTop: 26,
                  fontSize: 13.5,
                  color: "var(--on-dark-muted)",
                }}
              >
                {HERO.trust.map((t) => (
                  <li key={t} style={{ display: "flex", gap: 7, alignItems: "center" }}>
                    <span style={{ color: "var(--gold)" }}>
                      <Icon name="check" size={15} />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            {photo && (
              <div style={{ justifySelf: "center" }}>
                <DanPhoto size={380} />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CREDIBILITY STRIP */}
      <section className="band-cool" style={{ paddingTop: 36, paddingBottom: 36 }}>
        <div className="wrap">
          <div className="cred">
            {CREDENTIALS.map((c) => (
              <div className="cred-item" key={c.title}>
                <span className="ico gold">
                  <Icon name={c.icon} size={22} />
                </span>
                <div>
                  <h4>{c.title}</h4>
                  <p>{c.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROBLEM */}
      <section>
        <div className="wrap">
          <div className="section-head center">
            <div className="eyebrow">{PROBLEM.eyebrow}</div>
            <h2>{PROBLEM.headline}</h2>
            <p className="lead">{PROBLEM.sub}</p>
          </div>
          <div className="grid cols-3" style={{ marginTop: 32 }}>
            {PROBLEM.cards.map((c) => (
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

      {/* TWO LANES */}
      <section className="band-alt">
        <div className="wrap">
          <div className="section-head center">
            <div className="eyebrow">Who I work with</div>
            <h2>Two kinds of business, one approach.</h2>
          </div>
          <div className="grid cols-2" style={{ marginTop: 32 }}>
            {LANES.map((l) => (
              <Link href={l.href} className="card path-card" key={l.slug}>
                <span className="tag">{l.tag}</span>
                <span className={`ico ${l.accent}`}>
                  <Icon name={l.icon} size={22} />
                </span>
                <h3>{l.title}</h3>
                <p>{l.body}</p>
                <span className="more">
                  See how it works <Icon name="arrow" size={15} />
                </span>
              </Link>
            ))}
          </div>
          <p className="small" style={{ textAlign: "center", marginTop: 20 }}>
            Running several locations or a franchise system?{" "}
            <Link href="/franchises" style={{ color: "var(--navy)", fontWeight: 700 }}>
              See the multi-unit program
            </Link>
            .
          </p>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how">
        <div className="wrap">
          <div className="section-head center">
            <div className="eyebrow">{HOW_IT_WORKS.eyebrow}</div>
            <h2>{HOW_IT_WORKS.headline}</h2>
            <p className="lead">{HOW_IT_WORKS.sub}</p>
          </div>
          <div className="grid cols-4" style={{ marginTop: 32 }}>
            {HOW_IT_WORKS.steps.map((s) => (
              <div className="step" key={s.n}>
                <span className="n">{s.n}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            ))}
          </div>
          <div className="btn-row" style={{ marginTop: 32, justifyContent: "center" }}>
            <Link href="/guided-path" className="btn btn-primary">
              Read about Guided Path
            </Link>
          </div>
        </div>
      </section>

      {/* AI / HUMAN SPLIT */}
      <section className="band-navy">
        <div className="wrap">
          <div className="section-head center">
            <div className="eyebrow" style={{ color: "var(--gold)" }}>
              {SPLIT.eyebrow}
            </div>
            <h2>{SPLIT.headline}</h2>
            <p className="lead">{SPLIT.sub}</p>
          </div>
          <div className="grid cols-3" style={{ marginTop: 32 }}>
            {SPLIT.cols.map((c) => (
              <div className="card" key={c.label}>
                <span className="tag">{c.label}</span>
                <h3>{c.title}</h3>
                <ul className="stack-sm" style={{ marginTop: 10 }}>
                  {c.points.map((p) => (
                    <li key={p} style={{ display: "flex", gap: 8 }}>
                      <span style={{ color: "var(--gold-deep)", flex: "0 0 auto" }}>
                        <Icon name="check" size={16} />
                      </span>
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROOF */}
      <section>
        <div className="wrap">
          <div className="section-head center">
            <div className="eyebrow">Proof</div>
            <h2>See what the work looks like.</h2>
            <p className="lead">
              Sample monthly reviews built to show the depth of the analysis. Each one is labeled
              as a sample or as real client work.
            </p>
          </div>
          <div className="grid cols-2" style={{ marginTop: 32 }}>
            {samples.map((e) => (
              <Link href={`/results/${e.slug}`} className="card path-card" key={e.slug}>
                <span className="tag">{e.real ? "Real client" : "Sample"}</span>
                <h3>{e.company.short}</h3>
                <p className="small">
                  {e.meta.industry} · {e.meta.revenue}
                </p>
                <p>{e.meta.blurb}</p>
                <span className="more">
                  Read it <Icon name="arrow" size={15} />
                </span>
              </Link>
            ))}
          </div>
          <div className="btn-row" style={{ marginTop: 24, justifyContent: "center" }}>
            <Link href="/results" className="btn btn-ghost">
              See all results
            </Link>
          </div>
        </div>
      </section>

      {/* PRICING TEASER */}
      <section className="band-cool">
        <div className="wrap narrow" style={{ textAlign: "center" }}>
          <div className="eyebrow">{PRICING_TEASER.eyebrow}</div>
          <h2 style={{ marginTop: 8 }}>{PRICING_TEASER.headline}</h2>
          <p className="lead" style={{ marginTop: 14 }}>
            {PRICING_TEASER.body}
          </p>
          <div className="btn-row" style={{ marginTop: 24, justifyContent: "center" }}>
            <Link href="/pricing" className="btn btn-primary btn-lg">
              See pricing
            </Link>
          </div>
        </div>
      </section>

      {/* FOUNDER NOTE */}
      <section>
        <div className="wrap narrow">
          <div className="card" style={{ padding: 32 }}>
            <div className="eyebrow">A note from Dan</div>
            <p
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(22px,3.4vw,28px)",
                lineHeight: 1.35,
                color: "var(--navy-ink)",
                marginTop: 12,
              }}
            >
              {FOUNDER.quote}
            </p>
            <p style={{ marginTop: 16, fontWeight: 700 }}>
              {FOUNDER.name}
              <span style={{ fontWeight: 400, color: "var(--muted)" }}> · {FOUNDER.title}</span>
            </p>
            <div className="btn-row" style={{ marginTop: 16 }}>
              <Link href="/about" className="btn btn-ghost">
                More about me
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="band-alt">
        <div className="wrap narrow">
          <div className="section-head center">
            <h2>Questions owners ask</h2>
          </div>
          <div className="stack" style={{ marginTop: 28 }}>
            {FAQ.map((f) => (
              <details className="card" key={f.q} style={{ padding: "16px 20px" }}>
                <summary style={{ cursor: "pointer", fontWeight: 700, color: "var(--navy-ink)" }}>
                  {f.q}
                </summary>
                <p style={{ marginTop: 10 }}>
                  {f.a}
                  {f.q === "What does it cost?" && (
                    <>
                      {" "}
                      <Link href="/pricing" style={{ color: "var(--navy)", fontWeight: 700 }}>
                        See pricing
                      </Link>
                      .
                    </>
                  )}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
