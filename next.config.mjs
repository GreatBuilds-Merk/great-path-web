/** @type {import('next').NextConfig} */

// ============================================================================
// 301 redirects from the old Squarespace URLs.
//
// Every one of these had search traffic and inbound links pointing at it.
// Without these, that traffic hits a 404 and the ranking is lost — this file
// is the single most important thing to get right at launch.
//
// Original source: greatpathadvisors.com/sitemap.xml, captured 2026-08-25.
// Updated December 2026 for the consulting rebrand.
// ============================================================================

const redirects = [
  // --- December 2026 consulting rebrand -----------------------------------
  // The six Paths collapsed into one Guided Path. Every old Path URL lands there.
  { source: "/operator-path", destination: "/guided-path", permanent: true },
  { source: "/sales-brief", destination: "/guided-path", permanent: true },
  { source: "/growth-path", destination: "/guided-path", permanent: true },
  { source: "/cleanup-path-1", destination: "/guided-path", permanent: true },
  { source: "/cleanup-path", destination: "/guided-path", permanent: true },
  { source: "/ownership-path", destination: "/guided-path", permanent: true },
  { source: "/growth-patharchive", destination: "/guided-path", permanent: true },
  { source: "/cleanup-patharchive", destination: "/guided-path", permanent: true },
  { source: "/paths", destination: "/guided-path", permanent: true },
  { source: "/paths/operator", destination: "/guided-path", permanent: true },
  { source: "/paths/sales", destination: "/guided-path", permanent: true },
  { source: "/paths/automation", destination: "/guided-path", permanent: true },
  { source: "/paths/cleanup", destination: "/guided-path", permanent: true },
  { source: "/data-prep", destination: "/guided-path", permanent: true },
  { source: "/the-great-path-difference", destination: "/guided-path", permanent: true },

  // --- Exit Path keeps its own page: /paths/exit is NOT redirected ---------
  { source: "/exit-path", destination: "/paths/exit", permanent: true },
  { source: "/buyer-prep-toolkit", destination: "/paths/exit", permanent: true },
  { source: "/seller-prep-toolkit", destination: "/paths/exit", permanent: true },

  // --- AI Readiness Audit ----------------------------------------------------
  { source: "/ai-readiness-audit", destination: "/ai-readiness", permanent: true },
  { source: "/paths/ai-readiness", destination: "/ai-readiness", permanent: true },
  { source: "/tools", destination: "/ai-readiness", permanent: true },
  { source: "/tools/ai-readiness-audit", destination: "/ai-readiness", permanent: true },
  { source: "/tools/where-are-you", destination: "/ai-readiness", permanent: true },
  { source: "/tools/data-template", destination: "/ai-readiness", permanent: true },

  // --- Examples became Results -----------------------------------------------
  { source: "/examples", destination: "/results", permanent: true },
  { source: "/examples/dc-clark-homes", destination: "/results", permanent: true },
  { source: "/examples/:slug", destination: "/results/:slug", permanent: true },
  { source: "/success-stories", destination: "/results", permanent: true },
  { source: "/growth-path-examples", destination: "/results", permanent: true },
  { source: "/tristext", destination: "/results", permanent: true },

  // --- Franchise sub-pages ---------------------------------------------------
  { source: "/franchisebrief", destination: "/franchises", permanent: true },
  { source: "/franchiseoperator", destination: "/franchises", permanent: true },

  // --- Other old Squarespace URLs --------------------------------------------
  { source: "/home", destination: "/", permanent: true },
  { source: "/pricing-1", destination: "/pricing", permanent: true },
  { source: "/cart", destination: "/", permanent: false },
];

const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return redirects;
  },
};

export default nextConfig;
