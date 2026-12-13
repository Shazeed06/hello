import type { NextConfig } from "next";

const csp = [
  `default-src 'self'`,
  `script-src 'self' 'unsafe-inline' 'unsafe-eval' https://pagead2.googlesyndication.com https://fundingchoicesmessages.google.com https://*.adtrafficquality.google https://googleads.g.doubleclick.net https://www.googletagmanager.com https://www.google.com https://www.gstatic.com https://ssl.google-analytics.com https://va.vercel-scripts.com https://*.clarity.ms https://static.cloudflareinsights.com`,
  `style-src 'self' 'unsafe-inline' https://fonts.googleapis.com`,
  `img-src 'self' data: blob: https:`,
  `font-src 'self' https://fonts.gstatic.com data:`,
  `frame-src https://www.google.com https://www.googletagmanager.com https://pagead2.googlesyndication.com https://googleads.g.doubleclick.net https://*.adtrafficquality.google`,
  `connect-src 'self' https://pagead2.googlesyndication.com https://googleads.g.doubleclick.net https://fundingchoicesmessages.google.com https://www.google-analytics.com https://analytics.google.com https://ssl.google-analytics.com https://va.vercel-scripts.com https://*.clarity.ms https://*.adtrafficquality.google https://stats.g.doubleclick.net https://www.google.com`,
  `manifest-src 'self'`,
  `media-src 'self'`,
  `object-src 'none'`,
  `base-uri 'self'`,
  `form-action 'self'`,
  `frame-ancestors 'self'`,
  `upgrade-insecure-requests`,
].join("; ");

// In development, never send immutable Cache-Control for build assets: Turbopack
// reuses chunk URLs across rebuilds, so an immutable cache makes the browser
// serve stale chunks (and HMR then fails with "module factory not available").
// The long-lived immutable cache is correct only for production builds.
const isProd = process.env.NODE_ENV === "production";
const assetCache = isProd ? "public, max-age=31536000, immutable" : "no-store";

const nextConfig: NextConfig = {
  output: "standalone",
  experimental: {
    optimizePackageImports: ["lucide-react", "@radix-ui/react-dialog"],
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { hostname: "images.unsplash.com" },
      { hostname: "coinmind.in" },
      { hostname: "www.coinmind.in" },
    ],
  },
  async headers() {
    return [
      {
        // Everything EXCEPT the embeddable widget routes keeps the strict
        // security headers (including SAMEORIGIN framing).
        source: "/((?!widgets/).*)",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-XSS-Protection", value: "1; mode=block" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
          { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
          { key: "X-Permitted-Cross-Domain-Policies", value: "none" },
        ],
      },
      {
        // Embeddable widgets must be frameable from any site, so they drop
        // X-Frame-Options and use a permissive frame-ancestors policy. This is
        // the whole point of the widget: publishers iframe it and link back.
        source: "/widgets/:slug+",
        headers: [
          { key: "Content-Security-Policy", value: "frame-ancestors *;" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Cross-Origin-Resource-Policy", value: "cross-origin" },
        ],
      },
      { source: "/fonts/(.*)", headers: [{ key: "Cache-Control", value: assetCache }] },
      {
        source: "/(favicon\\.ico|icon\\.svg|apple-touch-icon\\.png|favicon-48x48\\.png|favicon-96x96\\.png|icon-192\\.png|icon-512\\.png|manifest\\.webmanifest)",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
          { key: "Cross-Origin-Resource-Policy", value: "cross-origin" },
          { key: "Access-Control-Allow-Origin", value: "*" },
        ],
      },
      { source: "/(_next/static)(.*)", headers: [{ key: "Cache-Control", value: assetCache }] },
      { source: "/(opengraph-image|twitter-image)(.*)", headers: [{ key: "Cache-Control", value: "public, max-age=86400" }] },
    ];
  },
  async redirects() {
    return [
      // Canonical host. www.coinmind.in was serving the full app with a 200
      // instead of redirecting, so every page existed under both hosts. The
      // pages' canonical tags already point at the apex, but Search Console was
      // still reporting "Duplicate, Google chose a different canonical", so this
      // forces a permanent redirect of every www request to the apex. It is
      // host-based with an absolute destination; apex requests (host
      // coinmind.in) never match it, so there is no redirect loop. Kept first so
      // it wins before any path-specific rule below.
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.coinmind.in" }],
        destination: "https://coinmind.in/:path*",
        permanent: true,
      },

      // Legacy /calc/* and /tool/* prefixes for pages that were later removed.
      // These exact rules must stay ABOVE the generic prefix rules below:
      // first match wins, so without them /calc/bmi would rewrite to
      // /calculators/bmi and then take a second 301 to /calculators. Sending
      // them straight to the section index keeps every old link to a single
      // hop. Kept in sync with the removal rules further down.
      // Author page consolidation: /about/author and /authors/sahil were two
      // profile pages for the same person, which Google flagged as duplicates
      // ("Google chose a different canonical"). /authors/sahil is the richer,
      // schema-complete hub (bio, credentials, recent articles), so the older
      // /about/author now 301s into it to consolidate the signals.
      { source: "/about/author", destination: "/authors/sahil", permanent: true },
      { source: "/calc/bmi", destination: "/calculators", permanent: true },
      { source: "/calc/calorie", destination: "/calculators", permanent: true },
      { source: "/calc/ideal-weight", destination: "/calculators", permanent: true },
      { source: "/calc/pregnancy-due-date", destination: "/calculators", permanent: true },
      { source: "/tool/coin-flip", destination: "/tools", permanent: true },
      { source: "/tool/random-number-generator", destination: "/tools", permanent: true },
      { source: "/tool/random-wheel", destination: "/tools", permanent: true },
      { source: "/tool/meme-generator", destination: "/tools", permanent: true },
      { source: "/tool/lorem-ipsum-generator", destination: "/tools", permanent: true },

      // Generic legacy-prefix rules. Everything not matched above maps
      // one-to-one onto a live route, so these resolve in a single hop.
      { source: "/calc/:slug*", destination: "/calculators/:slug*", permanent: true },
      { source: "/tool/:slug*", destination: "/tools/:slug*", permanent: true },
      // Phase 1.3: remove medical calculators (YMYL red flag on finance site)
      { source: "/calculators/bmi", destination: "/calculators", permanent: true },
      { source: "/calculators/calorie", destination: "/calculators", permanent: true },
      { source: "/calculators/ideal-weight", destination: "/calculators", permanent: true },
      { source: "/calculators/pregnancy-due-date", destination: "/calculators", permanent: true },
      // Phase 2.1: delete entertainment utilities
      { source: "/tools/coin-flip", destination: "/tools", permanent: true },
      { source: "/tools/random-number-generator", destination: "/tools", permanent: true },
      { source: "/tools/random-wheel", destination: "/tools", permanent: true },
      { source: "/tools/meme-generator", destination: "/tools", permanent: true },
      { source: "/tools/lorem-ipsum-generator", destination: "/tools", permanent: true },
      // Broken link fixes - blog posts linked internally but not yet published
      { source: "/blog/fd-vs-sip", destination: "/blog/sip-vs-lumpsum", permanent: true },
      { source: "/blog/how-to-save-income-tax-india-2025-guide", destination: "/income-tax", permanent: true },
      { source: "/blog/emergency-fund-how-much-need-india", destination: "/calculators/goal-emergency-fund", permanent: true },
      { source: "/blog/mutual-funds-sahi-hai-best-mutual-funds-india-2025", destination: "/investing", permanent: true },
      // Keyword-cannibalisation consolidation: this post was a near-verbatim
      // duplicate of /blog/cibil-score-check-improve-guide (same "check +
      // improve CIBIL, 600 to 750" intent and keywords), so the two competed
      // for the same queries and neither ranked. Removed from the post data and
      // 301'd into the stronger, more complete guide.
      { source: "/blog/how-to-check-improve-cibil-score", destination: "/blog/cibil-score-check-improve-guide", permanent: true },
      { source: "/blog/sukanya-samriddhi-yojana-2026", destination: "/blog/sukanya-samriddhi-yojana-guide", permanent: true },
      // Off-topic posts removed to tighten the site's finance focus. Generic
      // AI-tool listicles point to the AI tools hub; everything else (consumer
      // electronics, off-topic career/education) points to the blog index.
      { source: "/blog/best-ai-image-generators-2026", destination: "/ai-tools", permanent: true },
      { source: "/blog/best-ai-photo-editors-free-2026", destination: "/ai-tools", permanent: true },
      { source: "/blog/best-ai-writing-tools-2026", destination: "/ai-tools", permanent: true },
      { source: "/blog/best-ai-coding-assistants-2026", destination: "/ai-tools", permanent: true },
      { source: "/blog/ai-video-editor-reels-maker-free", destination: "/ai-tools", permanent: true },
      { source: "/blog/ai-content-detector-tools-free-2026", destination: "/ai-tools", permanent: true },
      { source: "/blog/ai-vs-machine-learning-difference", destination: "/ai-tools", permanent: true },
      { source: "/blog/best-laptops-under-50000-india", destination: "/blog", permanent: true },
      { source: "/blog/best-smartwatch-under-5000-india-2026", destination: "/blog", permanent: true },
      { source: "/blog/best-electric-scooter-under-1-lakh-2026", destination: "/blog", permanent: true },
      { source: "/blog/electric-cars-india-2026-price", destination: "/blog", permanent: true },
      { source: "/blog/ayurveda-wellness-trends-india-2026", destination: "/blog", permanent: true },
      { source: "/blog/linkedin-profile-tips-2026", destination: "/blog", permanent: true },
      { source: "/blog/digital-marketing-course-free-certificate", destination: "/blog", permanent: true },
      { source: "/blog/best-online-courses-free-india", destination: "/blog", permanent: true },
      { source: "/blog/government-job-prep-ssc-upsc-2026", destination: "/blog", permanent: true },
      { source: "/blog/ai-for-social-media-marketing", destination: "/ai-tools", permanent: true },
      { source: "/blog/ai-resume-builder-free-2026", destination: "/ai-tools", permanent: true },
      { source: "/blog/ai-tools-students-india-2026", destination: "/ai-tools", permanent: true },
      { source: "/blog/best-ai-apps-android-india", destination: "/ai-tools", permanent: true },
      { source: "/blog/digital-marketing-career-india", destination: "/blog", permanent: true },
      { source: "/blog/midjourney-vs-dall-e-vs-stable-diffusion", destination: "/ai-tools", permanent: true },
      { source: "/blog/perplexity-vs-google-vs-chatgpt", destination: "/ai-tools", permanent: true },
      { source: "/blog/ration-card-apply-online-2026", destination: "/blog", permanent: true },
      // Research sub-pages linked from /research hub but not yet built
      { source: "/research/old-regime-slabs-history", destination: "/research", permanent: true },
      { source: "/research/80c-limit-history", destination: "/research", permanent: true },
      { source: "/research/standard-deduction-history", destination: "/research", permanent: true },
      { source: "/research/nsc-rate-history", destination: "/research", permanent: true },
      { source: "/research/scss-rate-history", destination: "/research", permanent: true },
      { source: "/research/post-office-mis-rate-history", destination: "/research", permanent: true },
      { source: "/research/sukanya-samriddhi-rate-history", destination: "/research", permanent: true },
      { source: "/research/reverse-repo-rate-history", destination: "/research", permanent: true },
      { source: "/research/crr-slr-history", destination: "/research", permanent: true },
      { source: "/research/cpi-inflation-history", destination: "/research", permanent: true },
      { source: "/research/wpi-inflation-history", destination: "/research", permanent: true },
      { source: "/research/food-vs-headline-inflation", destination: "/research", permanent: true },
      { source: "/research/nps-returns-history", destination: "/research", permanent: true },
      { source: "/research/annuity-rates", destination: "/research", permanent: true },

      // ── URL structure consolidation ──────────────────────────────────────
      // /sip-returns was a second top-level section for the SIP topic, sitting
      // beside the /sip hub and generating the same amounts on a second axis.
      // Merged into /sip/[slug] (the slug shapes do not collide), so the SIP
      // cluster is one hub with one child namespace. Single-hop 301s: the
      // destination returns 200 directly, no chains.
      { source: "/sip-returns", destination: "/sip", permanent: true },
      { source: "/sip-returns/:slug", destination: "/sip/:slug", permanent: true },

      // Section parents that never had an index page and returned 404. Point
      // each at the closest equivalent page rather than the homepage, so the
      // redirect stays topically relevant (and is not read as a soft 404).
      // Neither source shadows a route: there is no app/currency/page.tsx or
      // app/in-hand-salary/page.tsx, only the [slug] children, which these
      // exact-match rules do not touch.
      { source: "/currency", destination: "/calculators/currency-converter", permanent: true },
      { source: "/in-hand-salary", destination: "/calculators/take-home-salary", permanent: true },
    ];
  },
  poweredByHeader: false,
  compress: true,
};

export default nextConfig;
