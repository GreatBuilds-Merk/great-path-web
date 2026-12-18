import Link from "next/link";
import { BRAND, EXIT } from "@/lib/brand";
import Icon from "@/components/Icon";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";

export const metadata = {
  title: "Exit Path",
  description:
    "A twelve month program to get your business ready to sell: clean books, provable margin, and a business that runs without you.",
};

export default function ExitPath() {
  return (
    <>
      <PageHero eyebrow={EXIT.hero.eyebrow} title={EXIT.hero.headline} sub={EXIT.hero.sub}>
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
          <h2>This is for you if</h2>
          <ul className="fit-list fit-yes" style={{ marginTop: 18 }}>
            {EXIT.forYouIf.map((t) => (
              <li key={t}>
                <span className="mk">
                  <Icon name="check" size={17} />
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band-cool">
        <div className="wrap narrow">
          <h2>What we work on</h2>
          <ul className="includes" style={{ marginTop: 18 }}>
            {EXIT.covers.map((t) => (
              <li key={t}>
                <Icon name="check" size={17} /> {t}
              </li>
            ))}
          </ul>
          <p className="lead" style={{ marginTop: 18 }}>
            {EXIT.deliverable}
          </p>
        </div>
      </section>

      <section>
        <div className="wrap narrow">
          <div className="eyebrow">Example</div>
          <h2 style={{ marginTop: 8 }}>What a readiness review looks like.</h2>
          <p className="lead" style={{ marginTop: 12 }}>
            A sample review for a seasonal shop being prepared for sale: what the next owner is
            buying, what the actions already in hand are worth, and what is left to do.
          </p>
          <div className="btn-row" style={{ marginTop: 20 }}>
            <a
              href="/briefings/seasonal-ice-cream-shop.html"
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost"
            >
              Open the sample review
            </a>
          </div>
          <p className="small" style={{ marginTop: 10 }}>
            This is a sample built to show the format. It is not a client.
          </p>
        </div>
      </section>

      <section className="band-alt">
        <div className="wrap narrow" style={{ textAlign: "center" }}>
          <div className="eyebrow">Pricing</div>
          <p className="lead" style={{ marginTop: 10 }}>
            {EXIT.pricing}
          </p>
          <div className="btn-row" style={{ marginTop: 18, justifyContent: "center" }}>
            <Link href="/pricing" className="btn btn-ghost">
              See all pricing
            </Link>
          </div>
        </div>
      </section>

      <CtaBand headline="Thinking about selling?" />
    </>
  );
}
