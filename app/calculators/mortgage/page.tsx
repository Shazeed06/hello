import { calcMeta } from "@/lib/seo";
import { calculators } from "@/lib/data";
import MortgageCalculator from "@/components/calc/MortgageCalculator";
import CalcPage from "@/components/calc/CalcPage";
import { Formula, Eq, Frac, Pow } from "@/components/calc/Formula";

const CALC = calculators.find((c) => c.slug === "mortgage")!;
export const metadata = calcMeta("mortgage", CALC.title + ": Monthly Payment & Interest", CALC.blurb);

export default function Page() {
  return (
    <CalcPage
      slug="mortgage"
      title="Mortgage Calculator"
      subtitle="Estimate your monthly home loan payment and the total interest you will pay over the life of the loan."
      calculator={<MortgageCalculator />}
      intro="A mortgage calculator turns a home price, down payment, loan term and interest rate into the one number that matters most: your monthly payment. Enter the details and this mortgage payment calculator works out the loan amount, the monthly principal-and-interest payment, the total interest over the full term and the total amount you will repay. It is built for US and UK buyers comparing 30-year and 25-year loans, but the currency toggle lets anyone run the numbers. Use it to see how a bigger down payment, a shorter term or a lower rate changes what you pay each month."
      how={{
        heading: "How your mortgage payment is calculated",
        body: (
          <>
            <p>
              First the calculator finds the loan amount: the home price
              minus your down payment. It then applies the standard amortising
              mortgage formula:
            </p>
            <Formula>
              <Eq name="M"><Frac top={<>P × i × (1 + i)<Pow>n</Pow></>} bottom={<>(1 + i)<Pow>n</Pow> − 1</>} /></Eq>
            </Formula>
            <p>
              Here <strong>M</strong> is the monthly payment, <strong>P</strong>{" "}
              is the loan amount, <strong>i</strong> is the monthly interest rate
              (the annual rate divided by 12 and by 100) and <strong>n</strong> is
              the number of monthly payments (the term in years multiplied by 12).
              Because the loan amortises, early payments are mostly interest and
              later ones mostly principal, but the monthly amount stays level.
            </p>
            <p>
              The result covers <strong>principal and interest only</strong>.
              Property taxes, homeowners or buildings insurance, HOA or service
              charges and any private mortgage insurance are additional and depend
              on where you buy, so budget for them on top of this figure.
            </p>
          </>
        ),
      }}
      faqs={[
        {
          q: "How does this mortgage calculator work?",
          a: "The mortgage calculator subtracts your down payment from the home price to get the loan amount, then applies the amortisation formula M = P·i·(1+i)^n / ((1+i)^n − 1), where i is the monthly interest rate and n is the number of monthly payments. It returns your monthly principal-and-interest payment, the total interest and the total amount repaid over the term.",
        },
        {
          q: "What is included in the monthly mortgage payment?",
          a: "This home loan calculator shows principal and interest only: the core repayment on the money you borrowed. It does not include property taxes, homeowners or buildings insurance, HOA or service charges, or private mortgage insurance. Those costs vary by location and lender, so add them separately to estimate your true monthly housing cost.",
        },
        {
          q: "How does the down payment affect my mortgage?",
          a: "A larger down payment reduces the loan amount, which lowers both your monthly payment and the total interest you pay over the life of the loan. It can also help you avoid private mortgage insurance and may qualify you for a better interest rate. Use the mortgage payment calculator to compare different down payment amounts side by side.",
        },
        {
          q: "Should I choose a 15, 25 or 30-year mortgage term?",
          a: "A shorter term such as 15 or 25 years means higher monthly payments but far less total interest, while a 30-year term keeps monthly payments lower at the cost of more interest overall. The 30-year loan is the US standard and 25 years is common in the UK. Adjust the term in this monthly mortgage calculator to see the trade-off for your situation.",
        },
        {
          q: "How much house can I afford on my income?",
          a: "A common guideline is to keep your total monthly housing cost (mortgage payment plus taxes, insurance and any service charges) at or below about 28% of your gross monthly income, and all your debt payments at or below roughly 36%. Lenders apply their own affordability tests and stress-test you at a higher rate, so use those percentages as a starting filter, then work backwards in this calculator until the monthly payment fits comfortably inside your budget.",
        },
        {
          q: "Why is most of my early mortgage payment interest?",
          a: "Because interest is charged on the balance you still owe, and that balance is largest at the start. On a 30-year loan of 300,000 at 6%, the first payment is roughly 1,500 of interest and only a few hundred of principal. As the balance falls, the interest share falls with it and the principal share rises, even though your monthly payment stays level. This is how amortisation works.",
        },
        {
          q: "Do extra payments really save mortgage interest?",
          a: "Yes, and the effect is larger than most people expect. Any extra amount goes straight against the principal, so every future month is charged interest on a smaller balance. Paying a modest amount extra each month on a 30-year loan can commonly cut several years off the term and save a large share of the total interest. Check your lender allows overpayments without an early repayment charge first.",
        },
        {
          q: "What is PMI and how do I avoid it?",
          a: "Private mortgage insurance protects the lender, not you, and US lenders typically require it when your down payment is under 20% of the home price. It is charged as a yearly percentage of the loan and added to your monthly bill. Putting down 20% avoids it outright, and once your equity builds past that level you can usually ask for it to be removed. This calculator shows principal and interest only, so any PMI sits on top.",
        },
      ]}
    />
  );
}
