import Link from "next/link";
import ArticleMarkdown from "@/components/ArticleMarkdown";
import FaqAccordion from "@/components/FaqAccordion";
import { breadcrumb, faqPage, graph } from "@/lib/ld";
import CalcIcon from "@/components/CalcIcon";
import { IconArrow } from "@/components/icons";

type HubLink = { title: string; href: string; desc: string };

export type HubFaq = { q: string; a: string };

type HubSectionDef = {
  title: string;
  links: HubLink[];
  columns?: 2 | 3 | 4;
};

function SectionHeading({ children }: { children: React.ReactNode }) {
  return <h2 className="font-display text-2xl text-ink mb-3">{children}</h2>;
}

/** Link lists as hairline rows; calculator links get their icon. */
export function HubSection({ title, links }: HubSectionDef) {
  return (
    <section className="grid gap-x-12 gap-y-2 border-t border-line py-10 lg:grid-cols-[240px_minmax(0,1fr)]">
      <SectionHeading>{title}</SectionHeading>
      <ul className="grid content-start gap-x-9 sm:grid-cols-2">
        {links.map((l) => {
          const calc = l.href.startsWith("/calculators/") ? l.href.split("/")[2] : null;
          return (
            <li key={l.href} className="border-b border-line">
              <Link href={l.href} className="group flex items-center gap-4 py-3.5">
                {calc && (
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-paper-2 text-ink transition-colors group-hover:bg-ink group-hover:text-white">
                    <CalcIcon slug={calc} size={27} />
                  </span>
                )}
                <span className="min-w-0 flex-1">
                  <h3 className="text-base font-semibold leading-snug text-ink">{l.title}</h3>
                  {l.desc && <p className="mt-0.5 text-sm leading-snug text-ink-soft line-clamp-2">{l.desc}</p>}
                </span>
                <IconArrow className="h-4 w-4 shrink-0 text-ink-faint transition-transform group-hover:translate-x-1 group-hover:text-gold-ink" />
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

type HubPageProps = {
  title: string;
  description: string;
  badge: string;
  sections: HubSectionDef[];
  relatedHubs?: { title: string; href: string }[];
  /** Short lead paragraph rendered directly under the h1 description. */
  intro?: string;
  /** Long-form markdown body rendered after the link sections. */
  bodyMarkdown?: string;
  /** Visible FAQ section + FAQPage structured data. */
  faqs?: HubFaq[];
};

// Typography for the long-form markdown body, matched to the hub design tokens.
const bodyProse = [
  "[&>*:first-child]:mt-0",
  "[&_h2]:font-display [&_h2]:text-xl sm:[&_h2]:text-2xl [&_h2]:font-600 [&_h2]:text-ink [&_h2]:mt-10 [&_h2]:mb-3 [&_h2]:leading-snug",
  "[&_h3]:font-display [&_h3]:text-base sm:[&_h3]:text-lg [&_h3]:font-600 [&_h3]:text-ink [&_h3]:mt-6 [&_h3]:mb-2",
  // The body column is max-w-3xl so its tables have room, but at 768px a
  // paragraph runs about 98 characters per line. Capping the running text at
  // 600px brings it to roughly 75 while leaving tables and headings full width.
  "[&_p]:text-ink-soft [&_p]:leading-relaxed [&_p]:mb-4 [&_p]:max-w-[640px]",
  "[&_ul]:list-disc [&_ul]:pl-5 [&_ul]:mb-4 [&_ul]:space-y-1.5 [&_ul]:text-ink-soft [&_ul]:max-w-[600px]",
  "[&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:mb-4 [&_ol]:space-y-1.5 [&_ol]:text-ink-soft [&_ol]:max-w-[600px]",
  "[&_li]:leading-relaxed",
  // <ArticleMarkdown/> wraps every table in .table-scroll, but the rule that
  // makes that wrapper scroll lives at `.article-body .table-scroll`, and this
  // column is not .article-body. So the 560px min-width below had nothing to
  // scroll inside and pushed the whole document to 576px at a 375px viewport:
  // the entire page scrolled sideways. The wrapper now carries its own
  // overflow, and the table keeps its min-width and scrolls within it.
  "[&_.table-scroll]:my-6 [&_.table-scroll]:overflow-x-auto [&_.table-scroll]:rounded-xl [&_.table-scroll]:border [&_.table-scroll]:border-line",
  "[&_table]:w-full [&_table]:min-w-[560px] [&_table]:border-collapse [&_table]:text-sm [&_table]:my-6",
  "[&_.table-scroll_table]:my-0",
  "[&_th]:border-b [&_th]:border-line [&_th]:px-3 [&_th]:py-2 [&_th]:text-left [&_th]:font-semibold [&_th]:text-ink [&_th]:align-bottom",
  "[&_td]:border-b [&_td]:border-line [&_td]:px-3 [&_td]:py-2 [&_td]:text-ink-soft [&_td]:align-top",
  "[&_strong]:text-ink [&_strong]:font-semibold",
].join(" ");

const hubArt = (title: string) => {
  const t = title.toLowerCase();
  if (t.includes("gold")) return "/art/gold.svg";
  if (t.includes("ipo")) return "/art/ipo.svg";
  if (t.includes("sip") || t.includes("invest") || t.includes("mutual")) return "/art/sip.svg";
  if (t.includes("tax") || t.includes("salary")) return "/art/salary.svg";
  if (t.includes("loan") || t.includes("emi")) return "/art/compare.svg";
  return "/art/budget.svg";
};

export default function HubPage({
  title,
  description,
  badge,
  sections,
  relatedHubs,
  intro,
  bodyMarkdown,
  faqs,
}: HubPageProps) {
  // Hub pages own their structured data now that the root layout no longer
  // reads the request path. A hub does not receive its own href, so the final
  // breadcrumb item carries the title with no url: Google reads a trailing
  // ListItem without `item` as the current page.
  const schemaGraph = graph([
    breadcrumb([{ name: "Home", path: "/" }, { name: title }]),
    ...(faqs && faqs.length > 0 ? [faqPage(faqs)] : []),
  ]);

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaGraph) }}
      />

      <header className="container-main grid items-center gap-x-14 gap-y-6 pt-10 pb-10 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="max-w-3xl">
          <p className="text-sm font-bold text-gold-ink">{badge}</p>
          <h1 className="mt-3 text-4xl text-ink leading-[1.05] sm:text-6xl">{title}</h1>
          <p className="mt-5 max-w-[640px] text-base text-ink-soft leading-relaxed sm:text-lg">{description}</p>
          {intro && <p className="mt-4 max-w-[680px] text-base text-ink-soft leading-relaxed">{intro}</p>}
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={hubArt(title)} alt="" width={360} height={260} className="hidden h-auto w-full lg:block" />
      </header>

      {/* Body */}
      <div className="container-main pb-12 sm:pb-16">
        {sections.map((s) => (
          <HubSection key={s.title} {...s} />
        ))}

        {/* Explainer + FAQ in a two-column layout so this block spans the same
            full width as the card grids above, instead of a narrow centre
            column. The reading text stays comfortable in the main column while
            a sticky sidebar carries related topics and a tools CTA. */}
        {(bodyMarkdown || (faqs && faqs.length > 0)) && (
          <div className="mt-4 grid gap-10 border-t border-line pt-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-8 min-w-0">
              {bodyMarkdown && (
                <div className={bodyProse}>
                  <ArticleMarkdown markdown={bodyMarkdown} />
                </div>
              )}

              {faqs && faqs.length > 0 && (
                <section className={bodyMarkdown ? "mt-14" : ""}>
                  <SectionHeading>Frequently Asked Questions</SectionHeading>
                  <FaqAccordion items={faqs} />
                </section>
              )}
            </div>

            <aside className="lg:col-span-4">
              <div className="space-y-6 lg:sticky lg:top-24">
                {relatedHubs && relatedHubs.length > 0 && (
                  <div className="border-t-2 border-ink pt-4">
                    <h2 className="font-display text-lg text-ink">Related topics</h2>
                    <div className="mt-3 flex flex-col">
                      {relatedHubs.map((r) => (
                        <Link
                          key={r.href}
                          href={r.href}
                          className="group -mx-2 flex items-center justify-between gap-2 rounded-lg px-2 py-2 text-sm font-medium text-ink-soft transition-colors hover:bg-forest-soft/40 hover:text-forest"
                        >
                          {r.title}
                          <IconArrow className="h-3.5 w-3.5 opacity-60 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                <div className="border-t-2 border-ink pt-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-forest">Free tools</p>
                  <p className="mt-1.5 text-sm font-semibold text-ink">
                    Put the numbers to work
                  </p>
                  <p className="mt-1 text-xs text-ink-soft">
                    CoinMind&apos;s calculators are instant, private and free - no sign-up.
                  </p>
                  <Link
                    href="/calculators"
                    className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-forest hover:underline"
                  >
                    Browse calculators <IconArrow className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
