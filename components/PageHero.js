export default function PageHero({ eyebrow, title, sub, children }) {
  return (
    <section className="band-dark">
      <div className="wrap narrow">
        {eyebrow && (
          <div className="eyebrow" style={{ color: "var(--gold)" }}>
            {eyebrow}
          </div>
        )}
        <h1 style={{ marginTop: 12 }}>{title}</h1>
        {sub && (
          <p className="lead" style={{ marginTop: 16 }}>
            {sub}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}
