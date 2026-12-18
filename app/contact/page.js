import { BRAND, CONTACT } from "@/lib/brand";
import PageHero from "@/components/PageHero";
import ApplyForm from "@/components/ApplyForm";

export const metadata = {
  title: "Contact",
  description: `Tell me about your business. If it looks like a fit, you can book a ${BRAND.callMinutes} minute call right away.`,
};

export default function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact" title={CONTACT.headline} sub={CONTACT.sub} />
      <section>
        <div className="wrap narrow">
          <ApplyForm />
          <p className="small" style={{ marginTop: 28 }}>
            {CONTACT.emailNote}{" "}
            <a href={`mailto:${BRAND.emailDan}`} style={{ color: "var(--navy)", fontWeight: 700 }}>
              {BRAND.emailDan}
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
