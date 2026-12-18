import Link from "next/link";
import { BRAND, ABOUT as A } from "@/lib/brand";
import DanPhoto, { hasDanPhoto } from "@/components/DanPhoto";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";

export const metadata = {
  title: "About",
  description:
    "Nearly two decades of analytics at a global leader, plus a physical shop, an online business, and a social following built from scratch.",
};

export default function About() {
  const photo = hasDanPhoto();
  return (
    <>
      <PageHero eyebrow={A.eyebrow} title={A.headline} sub={A.sub} />

      <section>
        <div className="wrap narrow">
          {photo && (
            <div style={{ marginBottom: 28 }}>
              <DanPhoto size={320} />
            </div>
          )}
          <div className="stack">
            {A.story.map((p) => (
              <p key={p} className="lead">
                {p}
              </p>
            ))}
          </div>
          <p
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(22px,3.4vw,28px)",
              lineHeight: 1.35,
              color: "var(--navy-ink)",
              margin: "26px 0",
              paddingLeft: 18,
              borderLeft: "3px solid var(--gold)",
            }}
          >
            {A.storyQuote}
          </p>
          <p className="lead">{A.storyClose}</p>
        </div>
      </section>

      <section className="band-cool">
        <div className="wrap narrow">
          <div className="eyebrow">The name</div>
          <h2 style={{ marginTop: 8 }}>Why it is called Great Path.</h2>
          <div style={{ display: "flex", gap: 10, margin: "18px 0" }}>
            {A.name.letters.map((l) => (
              <span
                key={l}
                style={{
                  width: 52,
                  height: 52,
                  display: "grid",
                  placeItems: "center",
                  borderRadius: 12,
                  background: "var(--navy)",
                  color: "var(--gold)",
                  fontFamily: "var(--font-display)",
                  fontWeight: 700,
                  fontSize: 28,
                }}
              >
                {l}
              </span>
            ))}
          </div>
          <p className="lead">{A.name.body}</p>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="section-head center">
            <div className="eyebrow">What makes it different</div>
            <h2>Four things you will notice.</h2>
          </div>
          <div className="grid cols-2" style={{ marginTop: 28 }}>
            {A.difference.map((d) => (
              <div className="card" key={d.title}>
                <h3>{d.title}</h3>
                <p style={{ marginTop: 8 }}>{d.body}</p>
                {d.points.length > 0 && (
                  <ul className="stack-sm" style={{ marginTop: 10, paddingLeft: 18, listStyle: "disc" }}>
                    {d.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                )}
                <p style={{ marginTop: 12, fontWeight: 700, color: "var(--navy-ink)" }}>{d.close}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band-alt">
        <div className="wrap">
          <div className="section-head center">
            <h2>What I hold myself to</h2>
          </div>
          <div className="grid cols-4" style={{ marginTop: 28 }}>
            {A.values.map((v) => (
              <div className="step" key={v.n}>
                <span className="n">{v.n}</span>
                <h3>{v.title}</h3>
                <p>{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap narrow" style={{ textAlign: "center" }}>
          <p className="lead">{A.founderNote}</p>
          <div className="btn-row" style={{ marginTop: 20, justifyContent: "center" }}>
            <Link href="/results" className="btn btn-ghost">
              See the work
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
