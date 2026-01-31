import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Bookkeeping Services – Peacock Bookkeeping Services Pittsburgh",
  description:
    "Comprehensive bookkeeping services for Pittsburgh small businesses. Monthly bookkeeping, QuickBooks setup, tax prep, payroll, CFO advisory, and more. Transparent pricing starting at $299/mo.",
};

const services = [
  {
    id: "monthly-bookkeeping",
    icon: "📒",
    name: "Monthly Bookkeeping",
    desc: "Never worry about your books again. We handle everything from bank reconciliation to financial statements so you can focus on running your business.",
    includes: ["Monthly bank & credit card reconciliation", "Expense categorization & tracking", "Monthly financial statements (P&L, Balance Sheet)", "Accounts payable & receivable management"],
    price: "Starting at $299/mo",
  },
  {
    id: "quickbooks-setup",
    icon: "💻",
    name: "QuickBooks Setup & Training",
    desc: "Stop fighting with QuickBooks. We'll set it up correctly from scratch and teach you how to use it confidently — or manage it entirely for you.",
    includes: ["Full QuickBooks Online setup & configuration", "Chart of accounts customization", "Bank & payment integrations", "One-on-one training sessions"],
    price: "Included in Growth plan",
  },
  {
    id: "tax-preparation",
    icon: "📋",
    name: "Tax Preparation Support",
    desc: "Stop dreading tax season. We prepare tax-ready books so your CPA can file fast and you never miss a deduction again.",
    includes: ["Year-end book closing & adjustments", "1099 preparation & filing", "Tax-ready financial statements", "CPA collaboration & handoff"],
    price: "Included in Growth plan",
  },
  {
    id: "payroll",
    icon: "💰",
    name: "Payroll Services",
    desc: "Payroll shouldn't be this hard. From tax calculations to direct deposits, we manage the entire payroll process accurately and on time.",
    includes: ["Payroll processing & direct deposits", "Payroll tax calculations & filings", "W-2 and 1099 preparation", "Employee onboarding support"],
    price: "Included in Scale plan",
  },
  {
    id: "financial-analysis",
    icon: "📊",
    name: "Financial Analysis & Reporting",
    desc: "Stop flying blind. Get clear reports and actionable insights that help you make confident business decisions backed by real data.",
    includes: ["Cash flow analysis & forecasting", "Budget vs. actual reporting", "Profitability analysis by service/product", "Custom KPI dashboards"],
    price: "Included in Growth plan",
  },
  {
    id: "cfo-advisory",
    icon: "🏛️",
    name: "Fractional CFO Advisory",
    desc: "Strategic financial guidance when you need it most — without the full-time CFO price tag. Perfect for growing businesses ready to scale.",
    includes: ["Strategic financial planning", "Growth strategy development", "Monthly strategy calls", "KPI tracking & performance reviews"],
    price: "Included in Scale plan",
  },
  {
    id: "catch-up-bookkeeping",
    icon: "🔄",
    name: "Catch-Up Bookkeeping",
    desc: "It's not too late to get current. We'll clean up months or years of backlogged books with a one-time, fixed-price engagement.",
    includes: ["Historical transaction reconciliation", "Past-due financial statement creation", "Tax-ready cleanup for prior periods", "System migration & setup"],
    price: "Fixed price: $300 – $3,000",
  },
];

const techLogos = [
  "QuickBooks", "QuickBooks Online", "Gusto", "Square", "Stripe", "Shopify", "Bill.com", "Excel",
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="section-navy py-16 md:py-20">
        <div className="max-w-[1200px] mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-5xl font-heading font-bold text-white mb-4">
            Professional Bookkeeping Services for Growing Businesses
          </h1>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto">
            Peacock Bookkeeping in Cranberry Township, PA provides comprehensive bookkeeping
            services that find the money your business is leaving on the table. All services
            include transparent, published pricing.
          </p>
        </div>
      </section>

      {/* Value Prop */}
      <section className="section-white py-12">
        <div className="max-w-[1200px] mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-heading font-bold text-navy mb-4">
            We Handle Your Books So You Can Focus on Growth
          </h2>
          <p className="text-text-muted max-w-2xl mx-auto">
            Every service is designed to save you time, reduce errors, and uncover financial
            opportunities. Choose the plan that matches your needs, or let us recommend one
            during your free consultation.
          </p>
        </div>
      </section>

      {/* Service Cards */}
      <section className="section-light py-16">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="space-y-8">
            {services.map((s, idx) => (
              <div key={s.id} id={s.id} className={`card grid md:grid-cols-5 gap-6 items-start ${idx % 2 === 1 ? "md:flex-row-reverse" : ""}`}>
                <div className="md:col-span-3">
                  <span className="text-3xl">{s.icon}</span>
                  <h3 className="font-heading font-bold text-navy text-xl mt-2 mb-3">{s.name}</h3>
                  <p className="text-text-dark leading-relaxed mb-4">{s.desc}</p>
                  <ul className="space-y-2">
                    {s.includes.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-text-muted">
                        <svg className="w-4 h-4 text-green mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="md:col-span-2 flex flex-col items-start md:items-end gap-3">
                  <span className="text-teal font-heading font-bold text-lg">{s.price}</span>
                  <Link href="/pricing" className="btn-secondary text-sm !py-2 !px-5">
                    View Pricing →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Integrations */}
      <section className="section-white py-16">
        <div className="max-w-[1200px] mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-heading font-bold text-navy mb-3">
            Technology We Work With
          </h2>
          <p className="text-text-muted mb-8">We integrate with the tools your business already uses.</p>
          <div className="flex flex-wrap justify-center gap-4">
            {techLogos.map((t) => (
              <span key={t} className="bg-bg-light px-5 py-3 rounded-lg text-sm font-medium text-text-dark">
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-teal py-16">
        <div className="max-w-[1200px] mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-3">
            Not Sure Which Service You Need?
          </h2>
          <p className="text-white/90 mb-8 max-w-xl mx-auto">
            Book a free consultation and we&apos;ll recommend the perfect package for your business.
          </p>
          <Link href="/contact" className="btn-white">
            Book a Free Consultation →
          </Link>
        </div>
      </section>
    </>
  );
}
