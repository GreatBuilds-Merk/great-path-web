import { BRAND } from "@/lib/brand";

export default function CtaBand({
  headline = "Let's see if this fits.",
  sub = `${BRAND.callMinutes} minutes, no prep, no pitch deck. I'll tell you honestly whether I can help.`,
  button = BRAND.callLabel,
}) {
  return (
    <section className="band-dark">
      <div className="wrap narrow" style={{ textAlign: "center" }}>
        <h2>{headline}</h2>
        <p className="lead" style={{ marginTop: 14 }}>
          {sub}
        </p>
        <div className="btn-row" style={{ marginTop: 26, justifyContent: "center" }}>
          <a href={BRAND.bookingUrl} className="btn btn-gold btn-lg">
            {button}
          </a>
        </div>
      </div>
    </section>
  );
}
