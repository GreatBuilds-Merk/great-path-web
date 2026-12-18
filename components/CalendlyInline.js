"use client";

import Script from "next/script";
import { BRAND } from "@/lib/brand";

export default function CalendlyInline() {
  return (
    <>
      <div
        className="calendly-inline-widget"
        data-url={`${BRAND.bookingUrl}?hide_gdpr_banner=1&primary_color=3f5f86`}
        style={{
          minWidth: 320,
          height: 720,
          background: "var(--card)",
          borderRadius: "var(--radius)",
          border: "1px solid var(--line)",
          overflow: "hidden",
        }}
      />
      <p className="small" style={{ marginTop: 12, textAlign: "center" }}>
        Scheduler not loading?{" "}
        <a
          href={BRAND.bookingUrl}
          style={{ color: "var(--navy)", fontWeight: 700 }}
          target="_blank"
          rel="noreferrer"
        >
          Open it in a new tab
        </a>
        .
      </p>
      <Script
        src="https://assets.calendly.com/assets/external/widget.js"
        strategy="lazyOnload"
      />
    </>
  );
}
