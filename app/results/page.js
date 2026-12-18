import Link from "next/link";
import { EXAMPLES } from "@/lib/examples";
import { BRAND, RESULTS, RESULTS_SLUGS } from "@/lib/brand";
import Icon from "@/components/Icon";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";

export const metadata = {
  title: "Results",
  description:
    "Sample and real monthly reviews that show the depth of the analysis, plus how I use the same tools on my own businesses.",
};

export default function Results() {
  const shown = RESULTS_SLUGS.map((s) => EXAMPLES.find((e) => e.slug === s)).filter(Boolean);

  return (
    <>
      <PageHero eyebrow={RESULTS.hero.eyebrow} title={RESULTS.hero.headline} sub={RESULTS.hero.sub} />

      <section>
        <div className="wrap">
          <div className="grid cols-2">
            {shown.map((e) => (
              <Link href={`/results/${e.slug}`} className="card path-card" key={e.slug}>
                <span
                  className="tag"
                  style={{ color: e.real ? "var(--gold-deep)" : "var(--muted)" }}
                >
                  {e.real ? "Real client" : "Sample"}
                </span>
                <h3>{e.company.short}</h3>
                <p className="small" style={{ marginTop: -2 }}>
                  {e.meta.industry} · {e.meta.revenue}
                </p>
                <p style={{ marginTop: 8 }}>{e.meta.blurb}</p>
                {e.basis && (
                  <p className="small" style={{ marginTop: 8, color: "var(--muted)" }}>
                    {e.basis}
                  </p>
                )}
                <div
                  style={{
                    display: "flex",
                    gap: 14,
                    marginTop: 14,
                    paddingTop: 14,
                    borderTop: "1px solid var(--line)",
                  }}
                >
                  {e.kpis.slice(0, 3).map((k) => (
                    <div key={k.label} style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 17, fontWeight: 800, letterSpacing: "-.02em" }}>
                        {k.value}
                      </div>
                      <div
                        style={{
                          fontSize: 10.5,
                          color: "var(--muted)",
                          marginTop: 2,
                          lineHeight: 1.25,
                        }}
                      >
                        {k.label}
                      </div>
                    </div>
                  ))}
                </div>
                <span className="more">
                  Read the full review <Icon name="arrow" size={15} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="band-cool">
        <div className="wrap narrow">
          <div className="eyebrow">{RESULTS.own.eyebrow}</div>
          <h2 style={{ marginTop: 8 }}>{RESULTS.own.headline}</h2>
          <p className="lead" style={{ marginTop: 12 }}>
            {RESULTS.own.body}
          </p>
          <ul className="includes" style={{ marginTop: 18 }}>
            {RESULTS.own.points.map((p) => (
              <li key={p}>
                <Icon name="check" size={17} /> {p}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section>
        <div className="wrap narrow" style={{ textAlign: "center" }}>
          <p className="small">{RESULTS.more}</p>
        </div>
      </section>

      <CtaBand headline="Want this for your business?" />
    </>
  );
}
