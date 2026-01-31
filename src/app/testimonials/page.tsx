import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Client Testimonials – Peacock Bookkeeping Services Pittsburgh",
  description:
    "See what Pittsburgh business owners say about Peacock Bookkeeping. 5.0 Google rating, 97% client retention, $1.2M+ in savings identified.",
};

const testimonials = [
  { quote: "Jordan found over $4,200 in deductions we had completely missed. Our tax bill dropped significantly and now we actually understand our numbers.", name: "Sarah M.", business: "Professional Services", initials: "SM" },
  { quote: "We were 6 months behind on our books and dreading tax season. Peacock got us current in two weeks and set up a system so we never fall behind again.", name: "Mike T.", business: "Construction", initials: "MT" },
  { quote: "The Financial Health Check alone was worth it. Jordan identified profit leaks we never knew existed and gave us a clear roadmap to fix them.", name: "Lisa R.", business: "Retail", initials: "LR" },
  { quote: "Jordan doesn't just do our books — she actually finds money we didn't know we were losing. Worth every penny.", name: "David K.", business: "Home Services", initials: "DK" },
  { quote: "Switching to Peacock was the best decision we made last year. Our books are clean, our taxes are simpler, and we saved thousands.", name: "Jennifer P.", business: "Professional Services", initials: "JP" },
  { quote: "As a nonprofit, we needed someone who understood fund accounting and grant tracking. Jordan delivered exactly what we needed.", name: "Maria S.", business: "Nonprofit", initials: "MS" },
  { quote: "I was doing my own books and it took me 15+ hours a month. Now I spend zero time on it and the reports are 10x better than anything I ever produced.", name: "Robert A.", business: "Manufacturing", initials: "RA" },
  { quote: "The transparent pricing is what first attracted me, but the quality of work is what keeps me. No hidden fees, no surprises — just great bookkeeping.", name: "Angela W.", business: "Food Service", initials: "AW" },
];

export default function TestimonialsPage() {
  return (
    <>
      {/* Hero */}
      <section className="section-navy py-16 md:py-20">
        <div className="max-w-[1200px] mx-auto px-4 text-center">
          <span className="inline-block bg-teal/20 text-teal px-4 py-1.5 rounded-full text-sm font-medium mb-4">
            Client Success Stories
          </span>
          <h1 className="text-3xl md:text-5xl font-heading font-bold text-white mb-4">
            They Stopped Losing Money. You Can, Too.
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Don&apos;t take our word for it — here&apos;s what our clients say about working
            with Peacock Bookkeeping.
          </p>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="section-teal py-8">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-white">
            <div>
              <p className="text-3xl font-heading font-bold">97%</p>
              <p className="text-sm text-white/80">Client Retention Rate</p>
            </div>
            <div>
              <p className="text-3xl font-heading font-bold">5.0 ⭐</p>
              <p className="text-sm text-white/80">Average Google Rating</p>
            </div>
            <div>
              <p className="text-3xl font-heading font-bold">$1.2M+</p>
              <p className="text-sm text-white/80">In Client Savings Identified</p>
            </div>
            <div>
              <p className="text-3xl font-heading font-bold">50+</p>
              <p className="text-sm text-white/80">Businesses Served</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial Grid */}
      <section className="section-white py-16">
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

      {/* Case Studies */}
      <section className="section-light py-16">
        <div className="max-w-[1200px] mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-heading font-bold text-navy text-center mb-10">
            What Happens When You Stop Losing Money
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="card">
              <span className="inline-block bg-teal/10 text-teal text-xs font-bold px-3 py-1 rounded-full mb-4">
                Professional Services
              </span>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-xs font-bold text-red-500 uppercase mb-1">Before</p>
                  <ul className="text-sm text-text-muted space-y-1">
                    <li>• Spending 15+ hours/month on books</li>
                    <li>• Missed $4,200 in deductions last year</li>
                    <li>• Constant tax season stress</li>
                  </ul>
                </div>
                <div>
                  <p className="text-xs font-bold text-green uppercase mb-1">After</p>
                  <ul className="text-sm text-text-muted space-y-1">
                    <li>• Zero hours spent on books</li>
                    <li>• Found $6,800 in missed deductions</li>
                    <li>• Tax season completed in half the time</li>
                  </ul>
                </div>
              </div>
              <p className="text-text-dark text-sm italic">&ldquo;I wish I had switched sooner. The time I save alone is worth it.&rdquo;</p>
            </div>

            <div className="card">
              <span className="inline-block bg-teal/10 text-teal text-xs font-bold px-3 py-1 rounded-full mb-4">
                Construction
              </span>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-xs font-bold text-red-500 uppercase mb-1">Before</p>
                  <ul className="text-sm text-text-muted space-y-1">
                    <li>• Books 6 months behind</li>
                    <li>• No idea of true profitability</li>
                    <li>• Paying too much in estimated taxes</li>
                  </ul>
                </div>
                <div>
                  <p className="text-xs font-bold text-green uppercase mb-1">After</p>
                  <ul className="text-sm text-text-muted space-y-1">
                    <li>• Books current within 2 weeks</li>
                    <li>• Clear monthly profit reports</li>
                    <li>• Estimated taxes reduced by 30%</li>
                  </ul>
                </div>
              </div>
              <p className="text-text-dark text-sm italic">&ldquo;Finally knowing our real numbers changed how we run the business.&rdquo;</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-teal py-16">
        <div className="max-w-[1200px] mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
            Ready to Be Our Next Success Story?
          </h2>
          <Link href="/contact" className="btn-white mt-4 inline-block">
            Get Your Free Financial Health Check →
          </Link>
        </div>
      </section>
    </>
  );
}
