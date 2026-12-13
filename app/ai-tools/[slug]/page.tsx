import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { aiTools } from "@/lib/data";
import { aiToolDetails, detailBySlug, detailByName } from "@/lib/aiToolDetails";
import { site } from "@/lib/site";
import ArticleMarkdown from "@/components/ArticleMarkdown";
import FaqAccordion from "@/components/FaqAccordion";
import { IconArrow, IconStar, IconCheck, IconX, IconBolt, IconSparkle } from "@/components/icons";

export function generateStaticParams() {
  return aiToolDetails.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const detail = detailBySlug(slug);
  const tool = detail && aiTools.find((t) => t.name === detail.name);
  if (!detail || !tool) return {};
  const title = `${tool.name} AI Review (2026): Free Access, Pricing & Features`;
  const description = `Complete ${tool.name} AI review (2026): free access guide, features, Indian pricing in INR, benchmarks, pros & cons, and best alternatives.`;
  return {
    title: { absolute: title },
    description,
    robots: { index: true, follow: true },
    alternates: { canonical: `/ai-tools/${slug}` },
    openGraph: {
      type: "article",
      url: `${site.url}/ai-tools/${slug}`,
      siteName: site.name,
      locale: "en_IN",
      title: `${tool.name} Review: Pricing & Features`,
      description,
      images: [
        { url: "/opengraph-image", width: 1200, height: 630, alt: `${tool.name} review` },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/opengraph-image"],
    },
  };
}

const tierStyle: Record<string, string> = {
  Free: "bg-forest-soft text-forest",
  Freemium: "bg-brass-soft text-brass",
  Paid: "bg-paper-2 text-ink-soft",
};

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const detail = detailBySlug(slug);
  const tool = detail && aiTools.find((t) => t.name === detail.name);
  if (!detail || !tool) notFound();

  const related = aiTools
    .filter((t) => t.region === tool.region && t.name !== tool.name)
    .slice(0, 3);

  const graph: Record<string, unknown>[] = [
    {
      "@type": "SoftwareApplication",
      name: tool.name,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      // Editorial score (our own review), expressed as a single Review/Rating,
      // NOT an AggregateRating, which would require real user-review counts.
      review: {
        "@type": "Review",
        reviewRating: {
          "@type": "Rating",
          ratingValue: tool.rating,
          bestRating: 5,
        },
        author: { "@type": "Organization", name: site.name },
      },
      publisher: { "@type": "Organization", name: tool.maker },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url },
        { "@type": "ListItem", position: 2, name: "AI Tools", item: `${site.url}/ai-tools` },
        { "@type": "ListItem", position: 3, name: tool.name, item: `${site.url}/ai-tools/${slug}` },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: detail.faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];
  const json = { "@context": "https://schema.org", "@graph": graph };

  return (
    <div className="container-main pb-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }}
      />

      {/* Breadcrumb */}
      <nav className="pt-8 text-sm text-ink-faint flex items-center gap-2 flex-wrap">
        <Link href="/" className="hover:text-forest">Home</Link>
        <span>/</span>
        <Link href="/ai-tools" className="hover:text-forest">AI Tools</Link>
        <span>/</span>
        <span className="text-ink">{tool.name}</span>
      </nav>

      {/* Header */}
      <header className="mt-6">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            {/* "<Tool> Review" matches the query these pages target; a bare
                product name competes with the vendor's own homepage. */}
            <h1 className="font-display text-4xl sm:text-5xl text-ink leading-[1.05]">
              {tool.name} Review
            </h1>
            <p className="mt-2 text-ink-faint font-medium">
              by {tool.maker} · {tool.category} · {tool.region}
            </p>
          </div>
          <div className="flex flex-col items-end gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-paper-2 px-3 py-1.5 text-sm font-semibold text-ink">
              <IconStar className="h-4 w-4 text-brass" />
              {tool.rating.toFixed(1)} / 5
            </span>
            <span className={`rounded-md px-2.5 py-1 text-xs font-semibold ${tierStyle[tool.tier]}`}>
              {tool.tier}
            </span>
          </div>
        </div>

        <p className="mt-5 text-lg text-ink-soft leading-relaxed">{tool.tagline}</p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href={detail.website}
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-forest-deep"
          >
            Visit {tool.name} <IconArrow className="h-4 w-4" />
          </a>
          <span className="text-sm text-ink-faint">
            Pricing: <strong className="text-ink font-semibold">{tool.pricing}</strong>
          </span>
        </div>
      </header>

      {/* Two-column body: the review reads at a comfortable width in the main
          column while a sticky sidebar carries the visit CTA, rating/pricing
          and related tools, so the page uses one full container width. */}
      <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-8 min-w-0">
      {/* Overview */}
      <section>
        <h2 className="font-display text-2xl text-ink">What is {tool.name}?</h2>
        <p className="mt-3 text-ink-soft leading-relaxed text-[1.05rem]">
          {detail.overview}
        </p>
      </section>

      {/* Full review body */}
      <section className="mt-4 article-body">
        <ArticleMarkdown markdown={detail.bodyMarkdown} />
      </section>

      {/* Pros & cons */}
      <section className="mt-12">
        <h2 className="font-display text-2xl text-ink">
          {tool.name} pros and cons
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-line bg-card p-5">
            <h3 className="font-display text-base text-forest">Pros</h3>
            <ul className="mt-3 space-y-2.5">
              {detail.pros.map((p) => (
                <li key={p} className="flex items-start gap-2.5 text-sm text-ink-soft">
                  <IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-line bg-card p-5">
            <h3 className="font-display text-base text-berry">Cons</h3>
            <ul className="mt-3 space-y-2.5">
              {detail.cons.map((c) => (
                <li key={c} className="flex items-start gap-2.5 text-sm text-ink-soft">
                  <IconX className="mt-0.5 h-4 w-4 shrink-0 text-berry" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Best for / not for */}
      <section className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border-l-4 border-forest bg-forest-soft/50 p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-forest">
            Best for
          </p>
          <p className="mt-2 text-ink-soft">{detail.bestFor}</p>
        </div>
        <div className="rounded-2xl border-l-4 border-brass bg-brass-soft/50 p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-brass">
            Not for
          </p>
          <p className="mt-2 text-ink-soft">{detail.notFor}</p>
        </div>
      </section>

      {/* Key benefits */}
      <section className="mt-10">
        <h2 className="font-display text-2xl text-ink">Why people like {tool.name}</h2>
        <ul className="mt-4 grid sm:grid-cols-2 gap-3">
          {tool.benefits.map((b) => (
            <li key={b} className="flex items-start gap-2.5 rounded-xl border border-line bg-card p-4 text-sm text-ink-soft">
              <IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
              {b}
            </li>
          ))}
        </ul>
      </section>

      {/* Use cases */}
      <section className="mt-10">
        <h2 className="font-display text-2xl text-ink">Best {tool.name} use cases</h2>
        <div className="mt-4 space-y-2.5">
          {detail.useCases.map((u, i) => (
            <div key={u} className="flex items-start gap-3 rounded-xl bg-paper-2 p-4">
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-forest text-white text-xs font-bold">
                {i + 1}
              </span>
              <span className="text-ink-soft">{u}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Hacks / pro tips */}
      <section className="mt-10">
        <h2 className="font-display text-2xl text-ink flex items-center gap-2">
          <IconBolt className="h-6 w-6 text-brass" /> {tool.name} tips &amp; hacks
        </h2>
        <ul className="mt-4 space-y-3">
          {detail.hacks.map((h) => (
            <li key={h} className="flex items-start gap-3 rounded-xl border-l-4 border-brass bg-brass-soft/50 p-4 text-ink-soft">
              <IconSparkle className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
              <span>{h}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Pricing box */}
      <section className="mt-10 rounded-2xl border border-line bg-card p-6">
        <h2 className="font-display text-xl text-ink">{tool.name} pricing</h2>
        <p className="mt-2 text-ink-soft">{tool.pricing}</p>
        <p className="mt-2 text-xs text-ink-faint">
          Pricing is indicative and can change, so always confirm on the{" "}
          <a href={detail.website} target="_blank" rel="noopener noreferrer nofollow" className="text-forest underline underline-offset-2">
            official {tool.name} website
          </a>
          .
        </p>
      </section>

      {/* Verdict */}
      <section className="mt-10 rounded-2xl border border-forest/30 bg-forest-soft/60 p-6">
        <h2 className="font-display text-xl text-ink flex items-center gap-2">
          <IconStar className="h-5 w-5 text-brass" /> Our verdict on {tool.name}
        </h2>
        <p className="mt-3 text-ink-soft leading-relaxed">{detail.verdict}</p>
        <p className="mt-4 text-sm font-semibold text-ink">
          {site.name} score: {tool.rating.toFixed(1)} / 5
        </p>
      </section>

      {/* FAQ */}
      <section className="mt-12">
        <h2 className="font-display text-2xl text-ink">
          {tool.name} FAQs
        </h2>
        <p className="mt-2 text-ink-soft">
          The questions people most often ask about {tool.name}, answered for
          Indian users.
        </p>
        <FaqAccordion items={detail.faq} className="mt-5" />
      </section>

          <div className="mt-8 rounded-2xl border border-line bg-paper-2 p-6 text-sm text-ink-soft">
            <strong className="text-ink">Note:</strong> {site.name} reviews are based
            on hands-on research and publicly available information. We may add
            affiliate links in future; if we do, they will never affect our ratings.
          </div>
        </div>

        <aside className="lg:col-span-4">
          <div className="sticky top-24 space-y-6">
            {/* Visit + rating + pricing */}
            <div className="rounded-2xl border border-forest/25 bg-forest-soft p-5">
              <span className="inline-flex items-center gap-1 rounded-full bg-card px-2.5 py-1 text-xs font-semibold text-ink shadow-sm">
                <IconStar className="h-3.5 w-3.5 text-brass" /> {tool.rating.toFixed(1)} / 5
              </span>
              <p className="mt-3 text-sm font-semibold text-ink">Try {tool.name}</p>
              <p className="mt-1 text-xs text-ink-soft">Pricing: {tool.pricing}</p>
              <a
                href={detail.website}
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="mt-3 inline-flex items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-forest-deep"
              >
                Visit {tool.name} <IconArrow className="h-4 w-4" />
              </a>
            </div>

            {/* Related tools */}
            {related.length > 0 && (
              <div className="rounded-2xl border border-line bg-card p-5 shadow-sm">
                <h2 className="font-display text-base text-ink">More {tool.region} tools</h2>
                <div className="mt-3 flex flex-col">
                  {related.map((t) => {
                    const d = detailByName(t.name);
                    return (
                      <Link
                        key={t.name}
                        href={d ? `/ai-tools/${d.slug}` : "/ai-tools"}
                        className="group -mx-2 flex items-center justify-between gap-2 rounded-lg px-2 py-2 text-sm font-medium text-ink-soft transition-colors hover:bg-forest-soft/40 hover:text-forest"
                      >
                        <span>
                          {t.name}
                          <span className="block text-xs text-ink-faint">{t.category}</span>
                        </span>
                        <IconArrow className="h-3.5 w-3.5 shrink-0 opacity-60 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
