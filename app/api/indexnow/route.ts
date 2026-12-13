import { site } from "@/lib/site";
import { calculators, posts, NOINDEX_POST_SLUGS } from "@/lib/data";
import { aiToolDetails } from "@/lib/aiToolDetails";
import { FINANCE_PROMPTS } from "@/lib/financePrompts";
import { GLOSSARY } from "@/lib/glossary";
import { INHAND_SLUGS } from "@/lib/pseo-inhand";

// GET /api/indexnow: submits every public URL to IndexNow (Bing, Yandex, Naver,
// Seznam). Bing's index feeds ChatGPT Search, so this gets pages discovered in
// hours instead of weeks. Trigger after each deploy with the secret header.
// Requires header: x-indexnow-secret: <INDEXNOW_SECRET env var>
export const dynamic = "force-dynamic";

function allUrls(): string[] {
  const paths = [
    "",
    "/calculators",
    "/tools",
    "/resume-builder",
    "/tools/invoice-generator",
    "/tools/budget-planner",
    "/tools/are-you-rich",
    "/tools/number-to-words",
    "/tools/scientific-calculator",
    "/tools/gpa-calculator",
    "/sip",
    "/income-tax",
    "/investing",
    "/loans",
    "/savings",
    "/retirement",
    "/budgeting",
    "/gold",
    "/ai-assistant",
    "/ai-tools",
    "/ai-tools/claude-for-finance",
    "/ai-tools/what-is-mcp",
    "/ai-tools/mcp-use-cases",
    "/glossary",
    "/news",
    "/blog",
    "/about",
    "/tax-regime-break-even",
    "/editorial-standards",
    "/affiliate-disclosure",
    "/contact",
    "/privacy",
    "/disclaimer",
    "/terms",
    "/methodology",
    "/corrections",
    "/authors/sahil",
    ...calculators.filter((c) => c.live).map((c) => `/calculators/${c.slug}`),
    ...posts.filter((p) => !NOINDEX_POST_SLUGS.has(p.slug)).map((p) => `/blog/${p.slug}`),
    ...aiToolDetails.map((d) => `/ai-tools/${d.slug}`),
    "/finance-prompts",
    ...FINANCE_PROMPTS.map((p) => `/finance-prompts/${p.slug}`),
    ...INHAND_SLUGS.map((s) => `/in-hand-salary/${s}`),
    "/research",
    "/research/ppf-rate-history",
    "/research/epf-rate-history",
    "/research/rbi-repo-rate-history",
    "/research/income-tax-slabs-history",
    "/credit-score",
    "/finance-today",
    ...GLOSSARY.filter((g) => g.category !== "Crypto").map((g) => `/glossary/${g.slug}`),
    "/ipos",
    "/ipos/nse-ipo",
    "/ipos/reliance-jio-ipo",
    "/ipos/jio-ipo-gmp-today",
    "/ipos/jio-ipo-allotment-status",
    "/ipos/zepto-ipo",
    "/ipos/oyo-ipo",
    "/ipos/hero-fincorp-ipo",
    "/ipos/phonepe-ipo",
    "/ipos/razorpay-ipo",
    "/ipos/ipo-gmp-today",
    "/gold-rate",
    "/silver-rate",
    "/ipos/upcoming-ipo",
    "/ipos/best-upcoming-ipos-2026",
    "/ipos/sme-ipo",
    "/ipos/mainboard-vs-sme-ipo",
    "/ipos/ipo-allotment-status",
    "/comparisons",
    "/comparisons/sip-vs-fd",
    "/comparisons/sip-vs-lumpsum",
    "/comparisons/ppf-vs-fd",
    "/comparisons/ppf-vs-nps",
    "/comparisons/old-vs-new-tax-regime",
    "/comparisons/nps-vs-epf",
    "/comparisons/mutual-fund-vs-stocks",
    "/comparisons/elss-vs-ppf",
    "/comparisons/nps-tier-1-vs-tier-2",
    "/comparisons/loan-prepayment-vs-investing",
    "/comparisons/fd-vs-debt-mutual-fund",
    "/comparisons/term-vs-ulip-vs-endowment",
    "/comparisons/floater-vs-individual-health-insurance",
  ];
  return paths.map((p) => `${site.url}${p}`);
}

export async function GET(request: Request) {
  const secret = process.env.INDEXNOW_SECRET;
  if (secret) {
    const provided = request.headers.get("x-indexnow-secret");
    if (provided !== secret) {
      return Response.json({ error: "Unauthorized" }, { status: 403 });
    }
  }
  const host = new URL(site.url).host;
  const urlList = allUrls();
  const body = {
    host,
    key: site.indexNowKey,
    keyLocation: `${site.url}/${site.indexNowKey}.txt`,
    urlList,
  };

  try {
    const res = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify(body),
    });
    return Response.json({
      submitted: urlList.length,
      indexNowStatus: res.status,
      ok: res.ok,
    });
  } catch (err) {
    return Response.json(
      { error: "IndexNow submission failed", detail: String(err) },
      { status: 500 }
    );
  }
}
