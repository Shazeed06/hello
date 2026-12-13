import { calcMeta } from "@/lib/seo";
import YouTubeEarningsCalculator from "@/components/calc/YouTubeEarningsCalculator";
import CalcPage from "@/components/calc/CalcPage";
import Link from "next/link";
import { Formula, Eq } from "@/components/calc/Formula";

export const metadata = calcMeta(
  "youtube-earnings",
  "YouTube Money Calculator India (2026): 1M Views = ₹40K to ₹2.8L | Live RPM",
  "How much does YouTube pay for 1,000, 1 Lakh, 1 Million & 2 Million views in India? Instant 2026 AdSense RPM, Shorts & sponsorship calculator by Indian niche.",
  "Utility"
);

export default function Page() {
  return (
    <CalcPage
      slug="youtube-earnings"
      title="YouTube Earnings Calculator India"
      subtitle="Calculate how much money YouTube pays in India for 1,000 to 10 Million views across Long-form and Shorts."
      quickAnswer={{
        title: "1 Million YouTube Views Payout in India (2026)",
        text: "1 million long-form views in India pay ₹40,000 to ₹70,000 for vlogs/entertainment, ₹1.2L to ₹2.5L for tech/education, and ₹2.5L to ₹4.5L for finance channels (Shorts pay ₹1,500 to ₹3,500 per 1M views). Use the calculator below for your exact niche & audience mix.",
        formula: "Estimated AdSense = (Monetised Views ÷ 1,000) × Niche RPM × Geo Multiplier",
      }}
      calculator={<YouTubeEarningsCalculator />}
      intro="Ever wondered how much Indian YouTubers actually earn from 1 Million views or 100,000 views? YouTube earnings in India depend heavily on your RPM (Revenue Per Mille, earnings per 1,000 views), your channel's niche, video duration, and viewer location. While entertainment and vlog channels make between ₹40 and ₹80 per 1,000 views, high-intent niches like personal finance and enterprise tech can make ₹250 to ₹500+ per 1,000 views. This calculator estimates your potential earnings from both Google AdSense and brand sponsorships."
      how={{
        heading: "How YouTube Earnings in India are Calculated",
        body: (
          <>
            <p>
              YouTube pays creators through the <strong>YouTube Partner Program (YPP)</strong> via Google AdSense. The standard creator revenue calculation uses <strong>RPM (Revenue Per Mille)</strong>:
            </p>
            <Formula>
              <Eq name="Total Earnings">(Total Monetised Views ÷ 1,000) × RPM</Eq>
            </Formula>
            <p>
              Under Google&apos;s monetization policy, creators receive <strong>55% of net ad revenue</strong> on long-form videos (YouTube retains 45%), and <strong>45% on YouTube Shorts</strong> (YouTube retains 55% to cover music licensing and creator pool costs).
            </p>

            <h3 className="text-lg font-bold text-ink mt-6 mb-2">
              YouTube Earnings by View Count in India (2026 Benchmark)
            </h3>
            <p>
              Here is how much money YouTube AdSense pays Indian creators across popular tiers:
            </p>

            <div className="overflow-x-auto my-4">
              <table className="w-full text-left text-xs border border-line rounded-xl overflow-hidden">
                <thead className="bg-paper-2 text-ink uppercase tracking-wider font-semibold">
                  <tr>
                    <th className="p-3">Views Count</th>
                    <th className="p-3">Entertainment / Vlogs</th>
                    <th className="p-3">Tech & Gadgets</th>
                    <th className="p-3">Finance & Stocks</th>
                    <th className="p-3">YouTube Shorts</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line text-ink-soft">
                  <tr className="hover:bg-paper-2">
                    <td className="p-3 font-semibold text-ink">10,000 Views</td>
                    <td className="p-3">₹400 to ₹700</td>
                    <td className="p-3">₹1,500 to ₹2,500</td>
                    <td className="p-3">₹2,500 to ₹4,500</td>
                    <td className="p-3">₹15 to ₹35</td>
                  </tr>
                  <tr className="hover:bg-paper-2">
                    <td className="p-3 font-semibold text-ink">100,000 Views</td>
                    <td className="p-3">₹4,000 to ₹7,000</td>
                    <td className="p-3">₹15,000 to ₹25,000</td>
                    <td className="p-3">₹25,000 to ₹45,000</td>
                    <td className="p-3">₹150 to ₹350</td>
                  </tr>
                  <tr className="hover:bg-paper-2 bg-forest/5 font-medium">
                    <td className="p-3 font-bold text-forest">1 Million Views (10 Lakh)</td>
                    <td className="p-3">₹40,000 to ₹70,000</td>
                    <td className="p-3">₹1,50,000 to ₹2,50,000</td>
                    <td className="p-3">₹2,50,000 to ₹4,50,000</td>
                    <td className="p-3">₹1,500 to ₹3,500</td>
                  </tr>
                  <tr className="hover:bg-paper-2">
                    <td className="p-3 font-semibold text-ink">2 Million Views (20 Lakh)</td>
                    <td className="p-3">₹80,000 to ₹1,40,000</td>
                    <td className="p-3">₹3,00,000 to ₹5,00,000</td>
                    <td className="p-3">₹5,00,000 to ₹9,00,000</td>
                    <td className="p-3">₹3,000 to ₹7,000</td>
                  </tr>
                  <tr className="hover:bg-paper-2">
                    <td className="p-3 font-semibold text-ink">5 Million Views</td>
                    <td className="p-3">₹2,00,000 to ₹3,50,000</td>
                    <td className="p-3">₹7,50,000 to ₹12,50,000</td>
                    <td className="p-3">₹12,50,000 to ₹22,50,000</td>
                    <td className="p-3">₹7,500 to ₹17,500</td>
                  </tr>
                  <tr className="hover:bg-paper-2">
                    <td className="p-3 font-semibold text-ink">10 Million Views (1 Cr)</td>
                    <td className="p-3">₹4,00,000 to ₹7,00,000</td>
                    <td className="p-3">₹15,00,000 to ₹25,00,000</td>
                    <td className="p-3">₹25,00,000 to ₹45,00,000</td>
                    <td className="p-3">₹15,000 to ₹35,000</td>
                  </tr>
                  <tr className="hover:bg-paper-2">
                    <td className="p-3 font-semibold text-ink">1 Billion Views (100 Cr)</td>
                    <td className="p-3">₹4 Cr to ₹7 Cr</td>
                    <td className="p-3">₹15 Cr to ₹25 Cr</td>
                    <td className="p-3">₹25 Cr to ₹45 Cr</td>
                    <td className="p-3">₹15L to ₹35L</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 className="text-lg font-bold text-ink mt-6 mb-2">
              YouTube Monthly Salary by Subscriber Count in India (2026)
            </h3>
            <p>
              While YouTube pays per view rather than per subscriber, active channels in India show predictable monthly income ranges based on subscriber tier (AdSense + average brand sponsorships):
            </p>
            <div className="overflow-x-auto my-4">
              <table className="w-full text-left text-xs border border-line rounded-xl overflow-hidden">
                <thead className="bg-paper-2 text-ink uppercase tracking-wider font-semibold">
                  <tr>
                    <th className="p-3">Subscriber Tier</th>
                    <th className="p-3">Typical Monthly Views</th>
                    <th className="p-3">Est. AdSense / Month</th>
                    <th className="p-3">Total With Sponsorships</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line text-ink-soft">
                  <tr className="hover:bg-paper-2">
                    <td className="p-3 font-semibold text-ink">100K Subscribers (Silver Play)</td>
                    <td className="p-3">1 Lakh to 3 Lakh</td>
                    <td className="p-3">₹8,000 to ₹45,000</td>
                    <td className="p-3 font-medium text-ink">₹25,000 to ₹1,20,000</td>
                  </tr>
                  <tr className="hover:bg-paper-2">
                    <td className="p-3 font-semibold text-ink">500K Subscribers</td>
                    <td className="p-3">5 Lakh to 15 Lakh</td>
                    <td className="p-3">₹35,000 to ₹2,00,000</td>
                    <td className="p-3 font-medium text-ink">₹1,20,000 to ₹5,00,000</td>
                  </tr>
                  <tr className="hover:bg-paper-2 bg-forest/5">
                    <td className="p-3 font-bold text-forest">1 Million Subscribers (Gold Play)</td>
                    <td className="p-3">10 Lakh to 30 Lakh</td>
                    <td className="p-3">₹75,000 to ₹4,50,000</td>
                    <td className="p-3 font-bold text-forest">₹3,00,000 to ₹12,00,000</td>
                  </tr>
                  <tr className="hover:bg-paper-2">
                    <td className="p-3 font-semibold text-ink">2 Million Subscribers</td>
                    <td className="p-3">20 Lakh to 60 Lakh</td>
                    <td className="p-3">₹1,50,000 to ₹9,00,000</td>
                    <td className="p-3 font-medium text-ink">₹6,00,000 to ₹25,00,000</td>
                  </tr>
                  <tr className="hover:bg-paper-2">
                    <td className="p-3 font-semibold text-ink">5 Million Subscribers</td>
                    <td className="p-3">50 Lakh to 1.5 Crore</td>
                    <td className="p-3">₹3,50,000 to ₹20,00,000+</td>
                    <td className="p-3 font-medium text-ink">₹15,00,000 to ₹50,00,000+</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 className="text-lg font-bold text-ink mt-6 mb-2">
              4 Factors That Maximize Your YouTube RPM in India
            </h3>
            <ul className="list-disc pl-5 space-y-2 text-ink-soft">
              <li>
                <strong>Video Length &gt; 8 Minutes:</strong> YouTube allows manual mid-roll ads only on videos longer than 8 minutes. Adding 2 to 3 well-placed mid-rolls can increase your revenue by 30% to 50% without annoying viewers.
              </li>
              <li>
                <strong>Target High-Paying Keywords:</strong> Advertisers in BFSI (Banking, Financial Services, Insurance), Real Estate, SaaS, and Crypto pay significantly higher CPMs because the customer lifetime value is high.
              </li>
              <li>
                <strong>Global Audience Reach:</strong> If 10% to 20% of your audience comes from the United States, United Kingdom, Canada, or Gulf countries (UAE/Saudi), your RPM can skyrocket 2x to 4x compared to an audience exclusively in India.
              </li>
              <li>
                <strong>Quarterly Seasonality (Q4 Diwali Peak):</strong> Ad rates peak in October to December (Diwali, Big Billion Days, New Year) due to aggressive festive brand marketing budgets, and drop in January (Q1).
              </li>
            </ul>

            <div className="mt-6 rounded-xl border border-line bg-paper p-4">
              <p className="text-sm text-ink-soft">
                Want a complete breakdown of actual RPM screenshots and creator earnings reports? Check out our detailed guide:{" "}
                <Link
                  href="/blog/youtube-earnings-per-million-views-india"
                  className="font-semibold text-forest underline hover:text-forest-dark"
                >
                  YouTube Earnings for 1 Million Views in India (2026 RPM Reality)
                </Link>
                . For tracking freelance and creator tax deductions, use our{" "}
                <Link
                  href="/calculators/take-home-salary"
                  className="font-semibold text-forest underline hover:text-forest-dark"
                >
                  Take-Home Salary & Tax Calculator
                </Link>
                .
              </p>
            </div>
          </>
        ),
      }}
      faqs={[
        {
          q: "How much does YouTube pay for 1 million views in India?",
          a: "In India, YouTube AdSense pays between ₹40,000 and ₹70,000 for 1 million views on entertainment, vlogs, and comedy channels (RPM of ₹40 to ₹70). On tech and tutorial channels, 1 million views generate ₹1,50,000 to ₹2,50,000. In high-paying niches like stock market, investing, and crypto, 1 million views can earn ₹2,50,000 to ₹4,50,000. For YouTube Shorts, 1 million views pay only ₹1,500 to ₹3,500.",
        },
        {
          q: "How much does a YouTuber with 500K, 1M, or 2M subscribers earn per month in India?",
          a: "YouTube pays per view rather than per subscriber, but a typical active Indian channel with 500K subscribers earns ₹35,000 to ₹2,00,000 per month from AdSense alone (and ₹1.2L to ₹5L with brand sponsorships). A 1 Million subscriber channel earns ₹75,000 to ₹4.5L in AdSense (₹3L to ₹12L total), while 2 Million subscribers typically generate ₹6L to ₹25L per month combined.",
        },
        {
          q: "How much money does YouTube pay for 2 million or 10 million views in India?",
          a: "For 2 million long-form views in India, AdSense pays ₹80,000 to ₹1,40,000 in entertainment/vlogs and ₹3,00,000 to ₹9,00,000 in tech or finance. For 10 million views (1 crore), creators earn ₹4,00,000 to ₹7,00,000 in entertainment, ₹15L to ₹25L in tech, and up to ₹45L in finance. For 10 million Shorts views, payout is ₹15,000 to ₹35,000.",
        },
        {
          q: "What is the difference between CPM and RPM?",
          a: "CPM (Cost Per Mille) is the amount advertisers pay per 1,000 ad impressions before YouTube takes its 45% revenue cut. RPM (Revenue Per Mille) is the exact amount you actually earn per 1,000 total video views after YouTube's share and including channel memberships, Super Chats, and YouTube Premium revenue. RPM is your true take-home metric.",
        },
        {
          q: "How much does YouTube pay for 1,000 views in India?",
          a: "For 1,000 views in India, long-form videos pay between ₹35 and ₹350 depending on the niche. Tech and finance pay around ₹150 to ₹350 per 1k views, whereas entertainment, music, and vlogs pay around ₹35 to ₹70. YouTube Shorts pay roughly ₹1.50 to ₹3.50 per 1,000 views.",
        },
        {
          q: "Which YouTube niches have the highest RPM in India?",
          a: "The highest paying niches in India are Personal Finance, Stock Trading, Mutual Funds, Cryptocurrencies, Enterprise SaaS, Web Development, and Digital Marketing, with RPMs ranging from ₹200 to over ₹500 per 1,000 views. Educational courses and smartphone reviews follow closely with ₹120 to ₹250 RPM.",
        },
        {
          q: "Why do YouTube Shorts pay so much less than long-form videos?",
          a: "Shorts ads appear between videos in the swipe feed rather than directly on individual videos. Ad revenue from all Shorts is pooled together, and 55% goes to YouTube for music licensing and platform operations, leaving 45% distributed to creators based on their share of total pool views. As a result, Shorts RPM in India averages between ₹1.5 and ₹4 per 1,000 views.",
        },
        {
          q: "When does Google AdSense pay Indian creators?",
          a: "Google AdSense pays creators monthly between the 21st and 26th of the month via Wire Transfer (SWIFT) directly into your Indian bank account, provided your balance has reached the $100 (approx. ₹8,500) minimum payment threshold.",
        },
        {
          q: "Do Indian YouTubers have to pay income tax on YouTube earnings?",
          a: "Yes. YouTube earnings, sponsorships, and affiliate commissions are treated as 'Profits and Gains of Business or Profession' (PGBP) under the Income Tax Act. Indian creators with annual turnover up to ₹75 Lakhs can opt for presumptive taxation under Section 44ADA (declaring 50% of revenue as taxable profit) or deduct genuine business expenses like camera gear, editing software, and internet bills.",
        },
        {
          q: "How much does YouTube pay for 1 billion views in India in rupees?",
          a: "For 1 billion (100 crore) long-form views in India, Google AdSense typically pays ₹4 crore to ₹7 crore for general entertainment/vlogs channels, ₹15 crore to ₹25 crore for tech/educational channels, and ₹25 crore to ₹45 crore in personal finance or with Western audience mix. For 1 billion YouTube Shorts views, AdSense pays roughly ₹15 lakh to ₹35 lakh.",
        },
        {
          q: "How much can Indian YouTubers earn from brand sponsorships?",
          a: "For channels with 100k to 500k monthly views, dedicated sponsored integrations in India typically pay ₹25,000 to ₹1,50,000 per video, while 60-second shoutouts pay ₹10,000 to ₹50,000. In finance and tech niches, sponsorship revenue often exceeds Google AdSense by 2x to 3x.",
        },
      ]}
    />
  );
}
