"use client";

import Link from "next/link";
import { useState, useMemo } from "react";
import { Search, FileText, Calculator, Wrench, Briefcase, GraduationCap, ArrowRight, Hash, DollarSign, Shield } from "lucide-react";
import { Pill, EmptyState } from "@/components/ui";

const ICON_MAP: Record<string, typeof FileText> = {
  "Calculator": Calculator,
  "Business": Briefcase,
  "Students": GraduationCap,
  "Text": Hash,
  "Money": DollarSign,
  "Careers": FileText,
  "Tax": DollarSign,
};

type Tool = {
  slug: string; href: string; title: string; blurb: string; tag: string; category: string;
};

const TOOLS: Tool[] = [
  { slug: "resume-builder", href: "/resume-builder", title: "Resume Builder", blurb: "Build an ATS-friendly resume with live preview and instant print/PDF export.", tag: "Careers", category: "Careers" },
  { slug: "budget-planner", href: "/tools/budget-planner", title: "50/30/20 Budget Planner", blurb: "Organise monthly take-home pay into needs, wants, and SIP/PPF savings goals.", tag: "Money", category: "Personal Finance" },
  { slug: "invoice-generator", href: "/tools/invoice-generator", title: "GST Invoice Generator", blurb: "Create clean freelance and small-business tax invoices in your browser.", tag: "Business", category: "Personal Finance" },
  { slug: "are-you-rich", href: "/tools/are-you-rich", title: "India Income Percentile Check", blurb: "Compare your household income against India's distribution and tax brackets.", tag: "Money", category: "Personal Finance" },
  { slug: "tax-regime-break-even", href: "/tax-regime-break-even", title: "Old vs New Tax Break-Even Tool", blurb: "Find the exact 80C/HRA deduction threshold where Old Regime beats New Regime.", tag: "Tax", category: "Tax & Salary" },
  { slug: "credit-score", href: "/credit-score", title: "CIBIL Credit Score Simulator", blurb: "Model how utilisation, EMIs, and inquiries impact your 90-day score recovery.", tag: "Money", category: "Tax & Salary" },
  { slug: "number-to-words", href: "/tools/number-to-words", title: "Number to Words (Lakh / Crore)", blurb: "Convert rupee figures accurately into Indian Lakh/Crore cheque words.", tag: "Text", category: "Utilities" },
  { slug: "scientific-calculator", href: "/tools/scientific-calculator", title: "Scientific Calculator", blurb: "Powers, logarithms, percentages, and financial exponent checks.", tag: "Calculator", category: "Utilities" },
  { slug: "gpa-calculator", href: "/tools/gpa-calculator", title: "CGPA & Percentage Converter", blurb: "Compute semester GPA, cumulative CGPA, and percentage equivalents.", tag: "Students", category: "Careers" },
];

const CATEGORIES = ["All", "Personal Finance", "Tax & Salary", "Careers", "Utilities"] as const;

const CAT_ICONS: Record<string, typeof Wrench> = {
  "Personal Finance": Briefcase,
  "Tax & Salary": Calculator,
  Careers: GraduationCap,
  Utilities: Wrench,
};

function padRow<T>(items: T[], cols: number): (T | null)[] {
  const r = items.length % cols;
  return r === 0 ? items : [...items, ...Array(cols - r).fill(null)];
}

export default function Page() {
  const [activeCat, setActiveCat] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    return TOOLS.filter((t) => {
      if (activeCat !== "All" && t.category !== activeCat) return false;
      if (search) {
        const q = search.toLowerCase();
        return t.title.toLowerCase().includes(q) || t.blurb.toLowerCase().includes(q);
      }
      return true;
    });
  }, [activeCat, search]);

  const grouped = useMemo(() => {
    const map = new Map<string, Tool[]>();
    const cats = activeCat === "All" ? CATEGORIES.slice(1) : [activeCat];
    for (const cat of cats) {
      const items = filtered.filter((t) => t.category === cat);
      if (items.length) map.set(cat, items);
    }
    return map;
  }, [filtered, activeCat]);

  // The featured card sits above the filter bar, so it only makes sense while the
  // full list is showing. Once someone searches or picks a category it would sit
  // there contradicting their filter.
  const isFiltering = search.trim() !== "" || activeCat !== "All";
  const resumeTool = isFiltering ? undefined : TOOLS.find((t) => t.slug === "resume-builder");

  return (
    <div>
      <section className="section-pad bg-white">
        <div className="container-main">
          <Pill>Finance &amp; Productivity Tools</Pill>
          <h1 className="h1 text-text mt-3">Free Finance &amp; Career Tools</h1>
          <p className="body text-text-muted mt-3 max-w-[640px]">
            Free browser-based tools for personal finance, freelancing, and everyday productivity: plan a 50/30/20
            budget, generate GST invoices, check your India income percentile, build an ATS resume, and convert
            Lakh/Crore numbers to words. Everything runs locally in your browser with no sign-up and no watermarks.
          </p>
          <div className="mt-4 inline-flex items-center gap-2 rounded-pill border border-border bg-bg-alt px-4 py-2 text-sm text-text-muted">
            <Shield className="h-4 w-4 text-brand" />
            100% private - your files never leave your device
          </div>
        </div>
      </section>

      {resumeTool && (
        <section className="pb-12 bg-white">
          <div className="container-main">
            <Link href={resumeTool.href} className="card overflow-hidden block hover:border-brand">
              <div className="grid md:grid-cols-12">
                <div className="md:col-span-7 p-8 flex flex-col justify-center">
                  <div className="flex items-center gap-2">
                    <Pill>Popular</Pill>
                    <span className="eyebrow text-text-muted">{resumeTool.tag}</span>
                  </div>
                  <h2 className="text-2xl font-bold text-text mt-3">{resumeTool.title}</h2>
                  <p className="text-sm text-text-muted mt-2">{resumeTool.blurb}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand">
                    Open {resumeTool.title} <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
                <div className="md:col-span-5 bg-bg-alt flex items-center justify-center min-h-[200px]">
                  <FileText className="h-16 w-16 text-text-muted/30" />
                </div>
              </div>
            </Link>
          </div>
        </section>
      )}

      <div className="sticky top-16 sm:top-20 z-40 bg-white/80 backdrop-blur-md border-b border-border">
        <div className="container-main py-3 space-y-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search tools..."
              className="w-full h-10 pl-10 pr-4 rounded-input border border-border text-sm bg-bg focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand"
            />
          </div>
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {CATEGORIES.map((cat) => {
              const count = cat === "All" ? TOOLS.length : TOOLS.filter((t) => t.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={activeCat === cat}
                  onClick={() => setActiveCat(cat)}
                  className={`whitespace-nowrap rounded-pill px-3 py-1.5 text-sm font-medium transition-colors ${
                    activeCat === cat
                      ? "bg-brand text-white"
                      : "bg-bg-alt text-text-muted hover:text-text border border-border"
                  }`}
                >
                  {cat} <span className="ml-1 text-xs opacity-60">({count})</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <section className="section-pad bg-bg-alt">
        <div className="container-main">
          {filtered.length === 0 ? (
            <EmptyState message="No tools match your filters." onClear={() => { setSearch(""); setActiveCat("All"); }} />
          ) : (
            <div className="space-y-16">
              {[...grouped.entries()].map(([cat, items]) => {
                const CatIcon = CAT_ICONS[cat] || Wrench;
                const cols = 3;
                return (
                  <section key={cat}>
                    <div className="flex items-center gap-2 mb-6">
                      <CatIcon className="h-5 w-5 text-brand" />
                      <h2 className="text-base font-semibold text-text">{cat}</h2>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 lg:grid-cols-3">
                      {(items.length > cols ? padRow(items, cols) : items).map((t, i) => {
                        if (!t) return <div key={`spacer-${i}`} className="hidden sm:block" />;
                        const Icon = ICON_MAP[t.tag] || Wrench;
                        return (
                          <Link key={t.slug} href={t.href} className="card card-h-full p-4">
                            <div className="flex items-start justify-between">
                              <Icon className="h-8 w-8 text-brand" />
                              <span className="eyebrow text-text-muted">{t.tag}</span>
                            </div>
                            <CardBody>
                              <h3 className="text-sm font-semibold text-text mt-2">{t.title}</h3>
                              <p className="text-xs text-text-muted mt-1 line-clamp-2">{t.blurb}</p>
                            </CardBody>
                            <CardFooter>
                              <span className="text-xs font-medium text-brand">Open</span>
                            </CardFooter>
                          </Link>
                        );
                      })}
                    </div>
                  </section>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

function CardBody({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`card-body ${className}`}>{children}</div>;
}
function CardFooter({ children }: { children: React.ReactNode }) {
  return <div className="card-footer pt-3">{children}</div>;
}
