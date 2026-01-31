import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Jordan Peacock – Peacock Bookkeeping Services Pittsburgh",
  description:
    "Meet Jordan Peacock, MBA and Certified QuickBooks ProAdvisor. 8+ years of corporate finance experience helping Pittsburgh small businesses find hidden profits.",
};

const benefits = [
  { icon: "🔍", title: "We Find Hidden Money", desc: "We don't just record transactions — we analyze them for missed deductions and savings opportunities." },
  { icon: "💲", title: "Transparent, Published Pricing", desc: "Know exactly what you'll pay. No surprise invoices, no hourly billing guesswork." },
  { icon: "📊", title: "Real-Time Financial Clarity", desc: "Access your financials 24/7 from anywhere. Make confident decisions with up-to-date data." },
  { icon: "📍", title: "True Local Presence", desc: "Based in Cranberry Township. We know the Pittsburgh business community inside and out." },
  { icon: "🤝", title: "Personal Service", desc: "You work directly with Jordan — not a rotating team of strangers. Your business deserves consistent attention." },
  { icon: "📈", title: "Growth-Focused", desc: "We scale with you. From startup to established business, our services grow as you grow." },
];

const testimonials = [
  {
    quote: "Jordan doesn't just do our books — she actually finds money we didn't know we were losing. Worth every penny.",
    name: "David K.",
    business: "Home Services",
    initials: "DK",
  },
  {
    quote: "Switching to Peacock was the best decision we made last year. Our books are clean, our taxes are simpler, and we saved thousands.",
    name: "Jennifer P.",
    business: "Professional Services",
    initials: "JP",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="section-navy py-16 md:py-20">
        <div className="max-w-[1200px] mx-auto px-4 text-center">
          <span className="inline-block bg-teal/20 text-teal px-4 py-1.5 rounded-full text-sm font-medium mb-4">
            About Us
          </span>
          <h1 className="text-3xl md:text-5xl font-heading font-bold text-white mb-4">
            The Bookkeeper Who Finds Money In Your Books
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Most bookkeepers organize your numbers. We find the money hiding in them.
          </p>
        </div>
      </section>

      {/* Jordan&apos;s Story */}
      <section className="section-white py-16">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="flex justify-center">
              <div className="w-72 h-80 rounded-2xl bg-bg-light border-2 border-gray-200 flex items-center justify-center text-7xl">
                👤
              </div>
            </div>
            <div>
              <h2 className="text-3xl font-heading font-bold text-navy mb-5">
                Meet Jordan Peacock, MBA
              </h2>
              <div className="space-y-4 text-text-dark leading-relaxed">
                <p>
                  With over 8 years of corporate finance and accounting experience, I started
                  Peacock Bookkeeping Services because I saw the same problem over and over —
                  small business owners losing money they didn&apos;t even know they were losing.
                </p>
                <p>
                  As a certified QuickBooks ProAdvisor and MBA graduate, I bring corporate-level
                  financial expertise to small businesses at a price they can actually afford.
                </p>
                <p>
                  Based in Cranberry Township, PA, I serve businesses throughout the Pittsburgh
                  metro area and nationwide through virtual bookkeeping.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 mt-6">
                <span className="bg-teal/10 text-teal px-4 py-2 rounded-lg text-sm font-medium">
                  QuickBooks ProAdvisor
                </span>
                <span className="bg-teal/10 text-teal px-4 py-2 rounded-lg text-sm font-medium">
                  MBA
                </span>
                <span className="bg-teal/10 text-teal px-4 py-2 rounded-lg text-sm font-medium">
                  Certified Bookkeeper
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* By The Numbers */}
      <section className="section-light py-16">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: "8+", label: "Years of Corporate Finance Experience" },
              { value: "50+", label: "Businesses Served" },
              { value: "$1.2M+", label: "In Client Savings Identified" },
              { value: "5.0 ⭐", label: "Google Rating" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-4xl font-heading font-bold text-teal mb-2">{stat.value}</p>
                <p className="text-text-muted text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-white py-16">
        <div className="max-w-[1200px] mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-navy text-center mb-10">
            Why Business Owners in the Pittsburgh Area Trust Peacock
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((b) => (
              <div key={b.title} className="card">
                <span className="text-3xl mb-3 block">{b.icon}</span>
                <h3 className="font-heading font-bold text-navy text-lg mb-2">{b.title}</h3>
                <p className="text-text-muted text-sm leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-light py-16">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="card">
                <div className="flex gap-0.5 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                  ))}
                </div>
                <p className="text-text-dark text-sm leading-relaxed mb-4">&ldquo;{t.quote}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-teal text-white flex items-center justify-center font-heading font-bold text-sm">
                    {t.initials}
                  </div>
                  <div>
                    <p className="font-bold text-sm text-navy">{t.name}</p>
                    <p className="text-text-muted text-xs">{t.business}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section-teal py-16">
        <div className="max-w-[1200px] mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
            Ready to See What&apos;s Hiding in Your Books?
          </h2>
          <Link href="/contact" className="btn-white mt-4 inline-block">
            Get Your Free Financial Health Check →
          </Link>
        </div>
      </section>
    </>
  );
}
