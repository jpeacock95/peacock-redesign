import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Industries We Serve – Peacock Bookkeeping Services Pittsburgh",
  description:
    "Specialized bookkeeping for Pittsburgh businesses in construction, real estate, food service, healthcare, manufacturing, retail, nonprofits, and more.",
};

const industries = [
  { id: "construction", icon: "🏗️", name: "Construction", desc: "Job costing, project tracking, equipment depreciation, and contractor compliance. We know the complexities of construction bookkeeping." },
  { id: "real-estate", icon: "🏠", name: "Real Estate", desc: "Commission tracking, property management accounting, and transaction-based bookkeeping for agents and investors." },
  { id: "food-service", icon: "🍽️", name: "Food Service", desc: "Inventory management, food cost analysis, tip reporting, and seasonal cash flow planning for restaurants and caterers." },
  { id: "professional-services", icon: "💼", name: "Professional Services", desc: "Time-based billing, retainer management, and profitability tracking for consultants, lawyers, and agencies." },
  { id: "retail", icon: "🛒", name: "Retail", desc: "Inventory valuation, sales tax compliance, POS integration, and multi-channel revenue tracking." },
  { id: "healthcare", icon: "🏥", name: "Healthcare", desc: "HIPAA-compliant bookkeeping, insurance billing coordination, and medical practice financial management." },
  { id: "manufacturing", icon: "🏭", name: "Manufacturing", desc: "Cost of goods sold tracking, inventory management, production cost analysis, and supply chain accounting." },
  { id: "home-services", icon: "🔧", name: "Home Services", desc: "Service call tracking, vehicle expenses, equipment depreciation, and seasonal revenue management for HVAC, plumbing, and electrical." },
  { id: "nonprofits", icon: "🤝", name: "Nonprofits", desc: "Fund accounting, grant tracking, donor management, functional expense reporting, and 990 preparation support." },
];

const reasons = [
  { icon: "📊", title: "Industry-Specific Reporting", desc: "Get financial reports formatted for your industry's unique KPIs and benchmarks." },
  { icon: "💡", title: "Proactive Tax Strategy", desc: "We know which deductions and credits apply specifically to your industry — so you never leave money on the table." },
  { icon: "📋", title: "Compliance Confidence", desc: "From contractor 1099s to nonprofit 990s, we ensure your industry-specific compliance requirements are met." },
  { icon: "📈", title: "Growth Insights", desc: "Industry benchmarks help us identify where your business is outperforming — and where opportunities exist." },
];

export default function IndustriesPage() {
  return (
    <>
      {/* Hero */}
      <section className="section-navy py-16 md:py-20">
        <div className="max-w-[1200px] mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-5xl font-heading font-bold text-white mb-4">
            Industries We Serve
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Every industry has unique financial challenges. We don&apos;t just do bookkeeping —
            we understand YOUR industry&apos;s specific needs and regulations.
          </p>
        </div>
      </section>

      {/* Industry Grid */}
      <section className="section-white py-16">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-6">
            {industries.map((ind) => (
              <div key={ind.id} id={ind.id} className="card group">
                <span className="text-4xl block mb-3">{ind.icon}</span>
                <h3 className="font-heading font-bold text-navy text-lg mb-2 group-hover:text-teal transition-colors">
                  {ind.name}
                </h3>
                <p className="text-text-muted text-sm leading-relaxed">{ind.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Expertise Matters */}
      <section className="section-light py-16">
        <div className="max-w-[1200px] mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-heading font-bold text-navy text-center mb-10">
            Why Industry-Specific Expertise Matters
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {reasons.map((r) => (
              <div key={r.title} className="card text-center">
                <span className="text-3xl block mb-3">{r.icon}</span>
                <h3 className="font-heading font-bold text-navy text-base mb-2">{r.title}</h3>
                <p className="text-text-muted text-sm">{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-teal py-16">
        <div className="max-w-[1200px] mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
            Ready to Work With Someone Who Understands Your Industry?
          </h2>
          <Link href="/contact" className="btn-white mt-4 inline-block">
            Get Your Free Financial Health Check →
          </Link>
        </div>
      </section>
    </>
  );
}
