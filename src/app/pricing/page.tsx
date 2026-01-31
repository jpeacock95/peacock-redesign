import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Transparent Pricing – Peacock Bookkeeping Services Pittsburgh",
  description:
    "Transparent bookkeeping pricing starting at $299/mo. No hidden fees, no hourly billing. Three simple plans for Pittsburgh small businesses. 100% satisfaction guaranteed.",
};

const faqs = [
  { q: "Is there a setup fee?", a: "No. You just pay the monthly rate for your plan." },
  { q: "Can I switch plans?", a: "Yes, you can upgrade or downgrade at any time." },
  { q: "What if I need something not in a plan?", a: "We offer custom quotes for complex needs." },
  { q: "Is there a contract?", a: "No. All plans are month-to-month. Cancel anytime." },
  { q: "What accounting software do you support?", a: "We primarily work with QuickBooks Online but also support Xero and other platforms." },
];

export default function PricingPage() {
  return (
    <>
      {/* Hero */}
      <section className="section-navy py-16 md:py-20">
        <div className="max-w-[1200px] mx-auto px-4 text-center">
          <span className="inline-block bg-teal/20 text-teal px-4 py-1.5 rounded-full text-sm font-medium mb-4">
            Transparent Pricing
          </span>
          <h1 className="text-3xl md:text-5xl font-heading font-bold text-white mb-4">
            Simple, Transparent Pricing — No Surprises, No Hidden Fees
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-8">
            Most bookkeeping firms make you call for a quote. We believe you deserve to know
            what you&apos;re paying before you ever pick up the phone.
          </p>
          <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-400">
            <span>⭐⭐⭐⭐⭐ 5.0 Stars on Google</span>
            <span>50+ Businesses Served</span>
            <span>🛡️ 100% Satisfaction Guaranteed</span>
          </div>
        </div>
      </section>

      {/* Why We Show Pricing */}
      <section className="section-light py-10">
        <div className="max-w-[800px] mx-auto px-4">
          <div className="border-l-4 border-teal bg-white rounded-r-lg p-6 shadow-sm">
            <h3 className="font-heading font-bold text-navy text-lg mb-2">Why We Publish Our Pricing</h3>
            <p className="text-text-muted text-sm leading-relaxed">
              90% of bookkeeping firms hide their pricing behind a &quot;call for quote&quot; wall.
              We think that&apos;s wrong. You&apos;re running a business — you need to know if
              something fits your budget before investing time in a sales call. Our pricing is
              simple, predictable, and designed to grow with your business.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Tiers */}
      <section className="section-white py-16">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-6">
            {/* Essentials */}
            <div className="card border border-gray-200 flex flex-col">
              <h3 className="font-heading font-bold text-navy text-xl mb-1">Essentials</h3>
              <p className="text-text-muted text-sm mb-4">Best for businesses that need reliable bookkeeping basics</p>
              <div className="mb-6">
                <span className="text-4xl font-heading font-bold text-navy">$299</span>
                <span className="text-text-muted text-sm">/month</span>
              </div>
              <ul className="space-y-3 text-sm text-text-dark mb-8 flex-1">
                {[
                  "Monthly bank reconciliation",
                  "Expense categorization",
                  "Monthly financial statements",
                  "Basic reporting",
                  "Email support",
                  "QuickBooks management",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <svg className="w-4 h-4 text-green mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/contact" className="btn-secondary text-center block">Get Started →</Link>
            </div>

            {/* Growth - Highlighted */}
            <div className="card border-2 border-teal flex flex-col relative">
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-teal text-white text-xs font-bold px-4 py-1 rounded-full">
                Most Popular
              </span>
              <h3 className="font-heading font-bold text-navy text-xl mb-1">Growth</h3>
              <p className="text-text-muted text-sm mb-4">Best for growing businesses that need financial clarity and insights</p>
              <div className="mb-6">
                <span className="text-4xl font-heading font-bold text-teal">$599</span>
                <span className="text-text-muted text-sm">/month</span>
              </div>
              <p className="text-xs text-teal font-semibold mb-3">Everything in Essentials, plus:</p>
              <ul className="space-y-3 text-sm text-text-dark mb-8 flex-1">
                {[
                  "Financial analysis & reporting",
                  "Cash flow management",
                  "Budget vs. actual tracking",
                  "Quarterly business reviews",
                  "Priority support",
                  "Tax preparation support",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <svg className="w-4 h-4 text-green mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/contact" className="btn-primary text-center block">Get Started →</Link>
            </div>

            {/* Scale */}
            <div className="card border border-gray-200 flex flex-col">
              <h3 className="font-heading font-bold text-navy text-xl mb-1">Scale</h3>
              <p className="text-text-muted text-sm mb-4">Best for established businesses that need strategic financial guidance</p>
              <div className="mb-6">
                <span className="text-4xl font-heading font-bold text-navy">$1,199</span>
                <span className="text-text-muted text-sm">/month</span>
              </div>
              <p className="text-xs text-teal font-semibold mb-3">Everything in Growth, plus:</p>
              <ul className="space-y-3 text-sm text-text-dark mb-8 flex-1">
                {[
                  "Fractional CFO advisory",
                  "Strategic financial planning",
                  "Growth strategy development",
                  "KPI tracking & dashboards",
                  "Monthly strategy calls",
                  "Payroll management",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <svg className="w-4 h-4 text-green mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/contact" className="btn-secondary text-center block">Get Started →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Options */}
      <section className="section-light py-12">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="card">
              <h3 className="font-heading font-bold text-navy text-lg mb-2">Customized Quote</h3>
              <p className="text-sm font-medium text-teal mb-3">Let&apos;s Match Your Needs</p>
              <p className="text-text-muted text-sm mb-4">
                Have complex needs? Multiple entities? High transaction volumes? We&apos;ll build
                a custom plan that fits.
              </p>
              <Link href="/contact" className="btn-secondary text-sm !py-2 !px-5">
                Request a Custom Quote →
              </Link>
            </div>
            <div className="card">
              <h3 className="font-heading font-bold text-navy text-lg mb-2">Catch-Up Bookkeeping</h3>
              <p className="text-sm font-medium text-teal mb-3">Fixed-Price Quotes: $300 – $3,000</p>
              <p className="text-text-muted text-sm mb-4">
                Behind on your books? We&apos;ll get you current with a one-time, fixed-price
                engagement. No hourly billing surprises.
              </p>
              <Link href="/contact" className="btn-secondary text-sm !py-2 !px-5">
                Get a Quote →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Fine Print */}
      <section className="section-white py-8">
        <div className="max-w-[800px] mx-auto px-4 text-center">
          <p className="text-text-muted text-sm">
            All plans are month-to-month with no long-term contracts. Pricing is based on
            standard small business transaction volumes. Businesses with unusually high volumes
            may require a custom quote. Cancel anytime.
          </p>
        </div>
      </section>

      {/* Satisfaction Guarantee */}
      <section className="section-teal py-12">
        <div className="max-w-[800px] mx-auto px-4 text-center">
          <span className="text-4xl block mb-3">🛡️</span>
          <h2 className="text-2xl md:text-3xl font-heading font-bold text-white mb-3">
            100% Satisfaction Guaranteed
          </h2>
          <p className="text-white/90">
            Not happy with your first month? We&apos;ll make it right. Your financial peace of
            mind is our top priority.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-light py-16">
        <div className="max-w-[800px] mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-heading font-bold text-navy text-center mb-10">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div key={faq.q} className="card">
                <h3 className="font-heading font-bold text-navy mb-2">{faq.q}</h3>
                <p className="text-text-muted text-sm">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section-navy py-16">
        <div className="max-w-[1200px] mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
            Ready to Stop Losing Money to Bookkeeping Mistakes?
          </h2>
          <Link href="/contact" className="btn-primary mt-4 inline-block">
            Get Your Free Financial Health Check →
          </Link>
        </div>
      </section>
    </>
  );
}
