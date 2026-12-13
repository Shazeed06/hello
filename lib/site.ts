// Central site configuration: change brand/domain here once, reflects everywhere.

export const site = {
  name: "CoinMind",
  tagline: "Smarter money decisions, powered by AI",
  // Canonical host. Served on Cloudflare Workers with the apex (coinmind.in) as
  // the primary custom domain; www.coinmind.in 301-redirects to the apex. Apex
  // is the canonical so sitemap, canonicals and OG stay consistent with what
  // actually serves.
  url: "https://coinmind.in",
  // Official domain mailbox powered by Cloudflare Email Routing (forwards to Gmail).
  email: "contact@coinmind.in",
  description:
    "Free personal finance calculators for India: SIP, EMI, income tax, FD, PPF and more. Educational guides, explained clearly. No sign-up.",
  locale: "en",
  authorName: "MD Sahil",
  // Named author/editor behind the content: E-E-A-T "Who" for a YMYL finance
  // site. CA (Final) is a genuine, relevant finance credential.
  author: {
    firstName: "MD",
    lastName: "Sahil",
    fullName: "MD Sahil",
    slug: "sahil",
    role: "Founder & Lead Analyst",
    credential: "CA (Final) candidate",
    bio: "MD Sahil is the founder of CoinMind and a CA (Final) candidate based in New Delhi. He builds free, verified personal finance calculators and explainers for Indian taxpayers and retail investors.",
    education: "CA (Final) candidate",
    location: "New Delhi, India",
    sebiDisclaimer: "Not a SEBI-registered investment adviser. This site is educational.",
  },
  // Analytics, Tag Manager & Search Console (CoinMind live accounts):
  gaId: "G-1ZQB0YPJCS", // GA4 Measurement ID
  gtmId: "GTM-5MMG4KLC",
  // Microsoft Clarity project id (heatmaps + session replay).
  clarityId: "z5x5yha3vs",
  googleVerification: "-S3tJnGDGCsP1TZH2m4Pf22meQCkexKzN-u0LfpyBDY", // GSC HTML-tag token
  // IndexNow key (Bing/Yandex/Naver instant indexing: also feeds ChatGPT Search
  // via Bing's index). The key file lives at /<key>.txt in public/.
  indexNowKey: "50d24150aec21af2e12f5995d1758905",
  // Google AdSense publisher ID: the FULL client value "ca-pub-XXXXXXXXXXXXXXXX".
  // This switches on the AdSense loader script (for site review + serving ads);
  // the matching line is in public/ads.txt.
  adsenseClientId: "ca-pub-5677983073792236",
} as const;

export type NavItem = {
  label: string;
  href: string;
  desc?: string;
  group?: string;
  /** Optional lucide icon key (see ICONS in components/Header.tsx). */
  icon?: string;
};

export const primaryNav: NavItem[] = [
  { label: "Calculators", href: "/calculators", desc: "SIP, EMI, tax, FD & more", group: "Finance" },
  { label: "Guides", href: "/blog", desc: "How-to & money tips", group: "Finance" },
  { label: "Glossary", href: "/glossary", desc: "Finance & AI terms", group: "Finance" },
  { label: "Finance Tools", href: "/tools/budget-planner", desc: "Budgeting, tax & career tools", group: "Tools" },
  { label: "AI Tools", href: "/ai-tools", desc: "Reviews & comparisons", group: "AI" },
  { label: "Ask AI", href: "/ai-assistant", desc: "Free AI money assistant", group: "AI" },
];

/**
 * Header navigation. Five clear top-level menus, each with a simple dropdown:
 * a 2-column list of its key links (icon + label + one-line description) and a
 * "View all" link to the section. `icon` keys resolve against ICONS in
 * components/Header.tsx; items without one fall back to a keyword match.
 */
export type NavMenu = {
  label: string;
  href: string;
  items: NavItem[];
};

export const navMenus: NavMenu[] = [
  {
    label: "Calculators",
    href: "/calculators",
    items: [
      { label: "SIP Calculator", href: "/calculators/sip", desc: "Mutual fund returns", icon: "invest" },
      { label: "Crorepati SIP", href: "/calculators/crorepati-calculator", desc: "Target ₹1 Crore corpus", icon: "sparkles" },
      { label: "Zero-Tax Salary", href: "/calculators/zero-tax-salary", desc: "Pay ₹0 tax up to ₹12L", icon: "tax" },
      { label: "Income Tax Calculator", href: "/calculators/income-tax", desc: "New vs old regime", icon: "tax" },
      { label: "EMI Calculator", href: "/calculators/emi", desc: "Loan monthly payment", icon: "loan" },
      { label: "FD Calculator", href: "/calculators/fd", desc: "Fixed deposit maturity", icon: "savings" },
      { label: "PPF Calculator", href: "/calculators/ppf", desc: "Tax-free long-term growth", icon: "ppf" },
      { label: "NPS Calculator", href: "/calculators/nps", desc: "Retirement corpus", icon: "retire" },
    ],
  },
  {
    label: "Guides",
    href: "/blog",
    items: [
      { label: "Blog & Articles", href: "/blog", desc: "Guides, how-tos & comparisons", icon: "book", group: "Read" },
      { label: "Finance & AI News", href: "/news", desc: "Latest explainers & updates", icon: "live", group: "Read" },
      { label: "Finance Today", href: "/finance-today", desc: "Live RBI, FD & gold rates", icon: "live", group: "Read" },
      { label: "Gold Rate Live", href: "/gold-rate", desc: "22K & 24K price in 25+ cities", icon: "sparkles", group: "Read" },
      { label: "Silver Rate Live", href: "/silver-rate", desc: "1 Kg & 10g Chandi rate today", icon: "sparkles", group: "Read" },
      { label: "Glossary", href: "/glossary", desc: "Finance & AI terms explained", icon: "book", group: "Read" },
      { label: "Investing", href: "/investing", desc: "Mutual funds, stocks & gold", icon: "invest", group: "Browse by topic" },
      { label: "Income Tax", href: "/income-tax", desc: "Regimes, deductions & ITR", icon: "tax", group: "Browse by topic" },
      { label: "Savings", href: "/savings", desc: "FD, PPF, RD & schemes", icon: "savings", group: "Browse by topic" },
      { label: "Loans", href: "/loans", desc: "Home, car & personal loans", icon: "loan", group: "Browse by topic" },
      { label: "Retirement", href: "/retirement", desc: "NPS, EPF, pension & FIRE", icon: "retire", group: "Browse by topic" },
      { label: "Credit Score", href: "/credit-score", desc: "Improve your CIBIL", icon: "credit", group: "Browse by topic" },
    ],
  },
  {
    label: "IPO",
    href: "/ipos",
    items: [
      { label: "Reliance Jio IPO", href: "/ipos/reliance-jio-ipo", desc: "Pipeline & Valuation Guide", icon: "flame" },
      { label: "Upcoming IPOs", href: "/ipos/upcoming-ipo", desc: "India DRHP & pipeline list", icon: "rocket" },
      { label: "IPO GMP Guide", href: "/ipos/ipo-gmp-today", desc: "How GMP & listing math work", icon: "chart" },
      { label: "Allotment Status", href: "/ipos/ipo-allotment-status", desc: "How to check online", icon: "tax" },
      { label: "Best IPOs 2026", href: "/ipos/best-upcoming-ipos-2026", desc: "Editorial pipeline watchlist", icon: "target" },
      { label: "Mainboard vs SME", href: "/ipos/mainboard-vs-sme-ipo", desc: "Which to choose", icon: "compare" },
    ],
  },
  {
    label: "Tools",
    href: "/calculators",
    items: [
      { label: "Budget Planner", href: "/tools/budget-planner", desc: "Track income & 50/30/20 rule", icon: "budget" },
      { label: "Invoice Generator", href: "/tools/invoice-generator", desc: "Professional GST invoices", icon: "tax" },
      { label: "Tax Break-Even", href: "/tax-regime-break-even", desc: "Old vs New deduction threshold", icon: "compare" },
      { label: "Credit Score Simulator", href: "/credit-score", desc: "90-day CIBIL boost planner", icon: "credit" },
      { label: "Are You Rich?", href: "/tools/are-you-rich", desc: "India income percentile check", icon: "target" },
      { label: "Resume Builder", href: "/resume-builder", desc: "ATS-friendly CV maker", icon: "resume" },
      { label: "Research & Rates", href: "/research", desc: "RBI, EPF & PPF rate history", icon: "chart" },
      { label: "All Utilities", href: "/tools", desc: "Browse all browser tools", icon: "fileText" },
    ],
  },
  {
    label: "AI",
    href: "/ai-tools",
    items: [
      { label: "AI Tool Reviews", href: "/ai-tools", desc: "Pricing, pros & cons", icon: "star", group: "Explore" },
      { label: "Ask AI", href: "/ai-assistant", desc: "Free AI money assistant", icon: "bot", group: "Explore" },
      { label: "ChatGPT", href: "/ai-tools/chatgpt", desc: "The default first stop", icon: "sparkles", group: "AI tools" },
      { label: "Claude", href: "/ai-tools/claude", desc: "Best for writing & analysis", icon: "sparkles", group: "AI tools" },
      { label: "Gemini", href: "/ai-tools/gemini", desc: "Best Indic language support", icon: "sparkles", group: "AI tools" },
      { label: "DeepSeek", href: "/ai-tools/deepseek", desc: "Frontier quality, free", icon: "sparkles", group: "AI tools" },
      { label: "Finance Prompts", href: "/finance-prompts", desc: "20 premium AI prompts", icon: "sparkles", group: "Guides" },
      { label: "Claude for Finance", href: "/ai-tools/claude-for-finance", desc: "5 ways + ready prompts", icon: "sparkles", group: "Guides" },
      { label: "What is MCP?", href: "/ai-tools/what-is-mcp", desc: "Model Context Protocol explained", icon: "book", group: "Guides" },
      { label: "What MCP Can Do", href: "/ai-tools/mcp-use-cases", desc: "Use cases, servers & setup", icon: "book", group: "Guides" },
    ],
  },
];

export const footerNav: { title: string; items: NavItem[] }[] = [
  {
    title: "Finance Hubs",
    items: [
      { label: "SIP Hub", href: "/sip" },
      { label: "Investing Hub", href: "/investing" },
      { label: "Income Tax Hub", href: "/income-tax" },
      { label: "Loans Hub", href: "/loans" },
      { label: "Savings Hub", href: "/savings" },
      { label: "Retirement Hub", href: "/retirement" },
      { label: "Gold Hub", href: "/gold" },
      { label: "Live Gold Rate", href: "/gold-rate" },
      { label: "Live Silver Rate", href: "/silver-rate" },
      { label: "Budgeting Hub", href: "/budgeting" },
      { label: "Credit Score Hub", href: "/credit-score" },
    ],
  },
  {
    title: "Calculators",
    items: [
      { label: "SIP Calculator", href: "/calculators/sip" },
      { label: "Crorepati SIP", href: "/calculators/crorepati-calculator" },
      { label: "Zero Tax Salary", href: "/calculators/zero-tax-salary" },
      { label: "YouTube Earnings", href: "/calculators/youtube-earnings" },
      { label: "Income Tax Calculator", href: "/calculators/income-tax" },
      { label: "EMI Calculator", href: "/calculators/emi" },
      { label: "FD Calculator", href: "/calculators/fd" },
      { label: "All calculators", href: "/calculators" },
    ],
  },
  {
    title: "Finance Tools",
    items: [
      { label: "Budget Planner", href: "/tools/budget-planner" },
      { label: "Invoice Generator", href: "/tools/invoice-generator" },
      { label: "Tax Break-Even", href: "/tax-regime-break-even" },
      { label: "Credit Score Simulator", href: "/credit-score" },
      { label: "Resume Builder", href: "/resume-builder" },
      { label: "All tools", href: "/tools" },
    ],
  },
  {
    title: "Explore",
    items: [
      { label: "AI Tools Directory", href: "/ai-tools" },
      { label: "Finance Today", href: "/finance-today" },
      { label: "Finance & AI Glossary", href: "/glossary" },
      { label: "Finance & AI News", href: "/news" },
      { label: "Guides & How-tos", href: "/blog" },
    ],
  },
  {
    title: "Trust & Transparency",
    items: [
      { label: "About the Author", href: "/authors/sahil" },
      { label: "Editorial Policy", href: "/editorial-policy" },
      { label: "Financial Review Process", href: "/financial-review-process" },
      { label: "Official Sources", href: "/sources" },
      { label: "Affiliate Disclosure", href: "/affiliate-disclosure" },
    ],
  },
  {
    title: "Company",
    items: [
      { label: "About", href: "/about" },
      { label: "Methodology", href: "/methodology" },
      { label: "Corrections", href: "/corrections" },
      { label: "Contact", href: "/contact" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Disclaimer", href: "/disclaimer" },
      { label: "Terms of Service", href: "/terms" },
    ],
  },
];
