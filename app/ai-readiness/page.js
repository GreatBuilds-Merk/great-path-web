import { AUDIT } from "@/lib/brand";
import PageHero from "@/components/PageHero";
import AuditForm from "@/components/AuditForm";

export const metadata = {
  title: "Free AI Readiness Audit",
  description:
    "Five quick questions to see where AI can actually help your business, and the three moves to make first. Free, about 3 minutes.",
};

export default function AiReadiness() {
  return (
    <>
      <PageHero eyebrow={AUDIT.hero.eyebrow} title={AUDIT.hero.headline} sub={AUDIT.hero.sub} />
      <section>
        <div className="wrap narrow">
          <AuditForm />
        </div>
      </section>
    </>
  );
}
