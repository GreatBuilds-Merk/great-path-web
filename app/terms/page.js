import Link from "next/link";
import { BRAND, LEGAL, GUIDED } from "@/lib/brand";
import { LegalHero, LegalBody, Clause, P } from "@/components/LegalPage";

export const metadata = {
  title: "Terms",
  description:
    "What Great Path provides, what it doesn't, how billing works, and who owns what.",
};

export default function Terms() {
  return (
    <>
      <LegalHero
        eyebrow="Terms of Service"
        title="What you're agreeing to."
        sub="Short, readable, and accurate to how the work actually runs."
      />

      <LegalBody>
        <Clause n="First" title="Who we are">
          <P>
            {LEGAL.entity} is a sole proprietorship providing small business consulting and
            AI implementation services. Throughout this page, &ldquo;we&rdquo;
            means {LEGAL.entity} and &ldquo;you&rdquo; means the client.
          </P>
        </Clause>

        <Clause n="Second" title="What we provide">
          <P>
            Depending on the program you choose: a setup and diagnosis session, a plan with
            milestones agreed with you, regular working sessions, and help setting up AI tools in
            your business. Some programs, such as the Exit Path, are scoped differently.
          </P>
          <P>
            What is included in your engagement is what we agree on your call and confirm in
            writing. This page governs the relationship; your written quote governs the scope.
          </P>
        </Clause>

        <Clause n="Third" title="What we are not">
          <P>
            This matters, so it is stated plainly. We are <strong>not</strong> accountants, auditors,
            attorneys, tax preparers, or licensed financial advisors, and nothing we provide is
            accounting, audit, legal, tax, or investment advice.
          </P>
          <P>
            Our analysis and recommendations are based on information you supply. They are not a
            substitute for professional advice from a licensed practitioner, they are not audited,
            and they should not be relied on for filings, financing applications, or legal
            proceedings. AI tools can make mistakes, so important decisions get a human check. Decisions you make about your business remain yours.
          </P>
        </Clause>

        <Clause n="Fourth" title="What we need from you">
          <P>
            The work depends on the information you share. You agree to provide it accurately and on a
            reasonable schedule, and to show up to scheduled sessions, and to tell us when something material changes in the business:
            a new location, a change in how revenue is recorded, a shift in goals.
          </P>
          <P>
            We do not audit or verify what you send. If the inputs are wrong, the analysis built on
            them will be wrong, and that is not something we can catch for you.
          </P>
        </Clause>

        <Clause n="Fifth" title="Fees and billing">
          <P>
            Your price is set after a call, based on the size of your business and the complexity
            of your data, and it is confirmed in writing before any work begins. Guided Path
            typically runs {GUIDED.monthlyLabel}, with a one-time setup fee of {GUIDED.setupLabel}.
          </P>
          <P>
            Recurring fees are month-to-month with no long-term lock-in. You can stop at the end of
            a billing period. If you prepay for a year, you receive {GUIDED.discountPct}% off the
            monthly fee. The discount does not apply to setup.
          </P>
          <P>
            <strong>Setup fees are one-time and non-refundable once the setup session has taken
            place</strong>, because that is real work delivered. We do not change your rate
            mid-term. If we propose a different rate, we will tell you in writing first and you can
            choose to stop instead.
          </P>
        </Clause>

        <Clause n="Sixth" title="Who owns what">
          <P>
            <strong>Your data is yours.</strong> You keep all rights to the business data you send
            us, and the plans and summaries we produce for you are yours to use however you like inside
            your business.
          </P>
          <P>
            <strong>Our methods are ours.</strong> The frameworks, templates, playbooks,
            and tools we build remain our property. You are licensed to use what we produce for
            your business, not to resell or redistribute our methods.
          </P>
        </Clause>

        <Clause n="Seventh" title="Confidentiality">
          <P>
            We treat everything you share as confidential. We will not disclose your business data,
            your figures, or your identity as a client without your explicit permission. The
            specifics of how we handle, store, and never share your information are set out in our{" "}
            <Link href="/privacy" style={{ color: "var(--navy)", fontWeight: 700 }}>
              Privacy policy
            </Link>
            , and those commitments are part of these terms.
          </P>
          <P>
            If we ever use work in marketing, it will be anonymized by industry with the business,
            its location, and its true performance figures changed to protect it, unless you have
            given us written permission to be named.
          </P>
        </Clause>

        <Clause n="Eighth" title="Limits">
          <P>
            We do the work carefully and honestly, but we cannot guarantee business outcomes. No
            advisor can promise revenue, profit, savings, a valuation, or a sale, and nothing we provide
            should be read as predicting what your business will do.
          </P>
          <P>
            To the extent the law allows, our total liability for any claim relating to the work is
            limited to the fees you paid us in the twelve months before the claim arose. We are not
            liable for indirect or consequential losses, including lost profits.
          </P>
        </Clause>

        <Clause n="Ninth" title="Ending the engagement">
          <P>
            Either of us can end a recurring engagement at the end of a billing period, for any
            reason. If you leave, you keep every plan and summary we have produced for you, and you can ask
            us to delete your data.
          </P>
        </Clause>

        <Clause n="Tenth" title="Changes and governing law">
          <P>
            We may update these terms. If a change materially affects active clients, we will tell
            them directly rather than quietly editing this page. These terms are governed by the
            laws of {LEGAL.governingLaw}.
          </P>
        </Clause>

        <Clause n="Eleventh" title="Contact">
          <P>
            Questions about these terms go to{" "}
            <a href={`mailto:${BRAND.emailDan}`} style={{ color: "var(--navy)", fontWeight: 700 }}>
              {BRAND.emailDan}
            </a>
            .
          </P>
        </Clause>
      </LegalBody>
    </>
  );
}
