import Link from "next/link";

const testimonials = [
  {
    quote: "Jordan found over $4,200 in deductions we had completely missed. Our tax bill dropped significantly and now we actually understand our numbers.",
    name: "Sarah M.",
    business: "Professional Services",
    initials: "SM",
  },
  {
    quote: "We were 6 months behind on our books and dreading tax season. Peacock got us current in two weeks and set up a system so we never fall behind again.",
    name: "Mike T.",
    business: "Construction",
    initials: "MT",
  },
  {
    quote: "The Financial Health Check alone was worth it. Jordan identified profit leaks we never knew existed and gave us a clear roadmap to fix them.",
    name: "Lisa R.",
    business: "Retail",
    initials: "LR",
  },
];

const services = [
  { icon: "📒", name: "Monthly Bookkeeping", desc: "Never worry about your books again. We handle everything from bank reconciliation to financial statements.", href: "/services#monthly-bookkeeping" },
  { icon: "💻", name: "QuickBooks Setup & Training", desc: "Stop fighting with QuickBooks. We'll set it up right and teach you how to use it confidently.", href: "/services#quickbooks-setup" },
  { icon: "📋", name: "Tax Preparation Support", desc: "Stop dreading tax season. We prepare tax-ready books so filing is fast and stress-free.", href: "/services#tax-preparation" },
  { icon: "💰", name: "Payroll Services", desc: "Payroll shouldn't be this hard. From tax calculations to direct deposits, we manage the entire process.", href: "/services#payroll" },
  { icon: "📊", name: "Financial Analysis & Reporting", desc: "Stop flying blind. Get clear reports and insights that help you make confident business decisions.", href: "/services#financial-analysis" },
  { icon: "🏛️", name: "Fractional CFO Advisory", desc: "Strategic financial guidance when you need it most — without the full-time CFO price tag.", href: "/services#cfo-advisory" },
  { icon: "🔄", name: "Catch-Up Bookkeeping", desc: "It's not too late to get current. We'll clean up months or years of backlogged books.", href: "/services#catch-up-bookkeeping" },
];

const industries = [
  { icon: "🏗️", name: "Construction" },
  { icon: "🏠", name: "Real Estate" },
  { icon: "🍽️", name: "Food Service" },
  { icon: "💼", name: "Professional Services" },
  { icon: "🛒", name: "Retail" },
  { icon: "🏥", name: "Healthcare" },
  { icon: "🏭", name: "Manufacturing" },
  { icon: "🔧", name: "Home Services" },
  { icon: "🤝", name: "Nonprofits" },
];

export default function Home() {
  return (
    <>
      {/* Section 1: Hero */}
      <section className="section-navy py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="grid md:grid-cols-5 gap-10 items-center">
            <div className="md:col-span-3">
              <span className="inline-block bg-teal/20 text-teal px-4 py-1.5 rounded-full text-sm font-medium mb-6">
                Pittsburgh&apos;s Profit-Finding Bookkeeper
              </span>
              <h1 className="text-3xl md:text-[44px] leading-tight font-heading font-bold text-white mb-5">
                The Average Small Business Loses $6,300+ in Missed Deductions Every Year
              </h1>
              <p className="text-gray-300 text-lg mb-8 leading-relaxed max-w-xl">
                Get a Free 30-Minute Financial Health Check — We&apos;ll find hidden profit leaks, errors, and missed deductions in your books. No commitment required.
              </p>
              <Link href="/contact" className="btn-primary text-base">
                Get Your Free Financial Health Check →
              </Link>
              <div className="flex flex-wrap gap-x-6 gap-y-2 mt-6 text-sm text-gray-400">
                <span className="flex items-center gap-1.5">
                  <svg className="w-4 h-4 text-green" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                  No commitment required
                </span>
                <span className="flex items-center gap-1.5">
                  <svg className="w-4 h-4 text-green" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                  No obligation
                </span>
                <span className="flex items-center gap-1.5">
                  <svg className="w-4 h-4 text-green" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                  Results in 30 minutes
                </span>
              </div>
            </div>
            <div className="md:col-span-2 flex flex-col items-center text-center">
              <div className="w-44 h-44 rounded-full bg-navy-light border-4 border-teal/30 flex items-center justify-center text-5xl mb-4">
                👤
              </div>
              <p className="text-white font-heading font-semibold text-lg">Jordan Peacock, MBA</p>
              <p className="text-teal text-sm font-medium mt-1">Certified QuickBooks ProAdvisor</p>
              <div className="flex items-center gap-1 mt-3">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                ))}
                <span className="text-white text-sm ml-1">5.0 on Google</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Trust Bar */}
      <section className="section-light py-6">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="flex flex-wrap justify-center items-center gap-x-10 gap-y-4 text-sm text-text-muted">
            <span className="flex items-center gap-2 font-medium">
              <span className="text-teal text-lg">✓</span> QuickBooks ProAdvisor Certified
            </span>
            <span className="flex items-center gap-2 font-medium">
              <span className="text-teal text-lg">✓</span> Intuit Certified
            </span>
            <span className="flex items-center gap-2 font-medium">
              <span className="text-teal text-lg">✓</span> MBA
            </span>
            <span className="flex items-center gap-2 font-medium">
              <span className="text-teal text-lg">✓</span> 50+ Businesses Served
            </span>
            <span className="flex items-center gap-2 font-medium">
              <span className="text-teal text-lg">🛡️</span> 100% Satisfaction Guaranteed
            </span>
          </div>
        </div>
      </section>

      {/* Section 3: Social Proof Stats */}
      <section className="section-white py-16">
        <div className="max-w-[1200px] mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-navy mb-10">
            Trusted by Pittsburgh Business Owners
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: "$1.2M+", label: "In Savings Identified for Clients" },
              { value: "97%", label: "Client Retention Rate" },
              { value: "5.0 ⭐", label: "Google Rating" },
              { value: "50+", label: "Businesses Served" },
            ].map((stat) => (
              <div key={stat.label} className="card text-center">
                <p className="text-3xl md:text-4xl font-heading font-bold text-teal mb-2">{stat.value}</p>
                <p className="text-text-muted text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Client Testimonials */}
      <section className="section-light py-16">
        <div className="max-w-[1200px] mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-navy text-center mb-10">
            Here&apos;s What Happens When Your Books Are Finally Under Control
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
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
          <div className="text-center mt-8">
            <Link href="/testimonials" className="text-teal font-semibold hover:text-teal-dark transition-colors">
              Read More Success Stories →
            </Link>
          </div>
        </div>
      </section>

      {/* Section 5: How It Works */}
      <section className="section-white py-16">
        <div className="max-w-[1200px] mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-navy mb-3">
            How the Free Financial Health Check Works
          </h2>
          <p className="text-text-muted mb-12 max-w-2xl mx-auto">
            In just 30 minutes, we&apos;ll review your books and show you exactly where money is hiding.
          </p>
          <div className="grid md:grid-cols-5 gap-6">
            {[
              { step: "1", icon: "📞", title: "Book Your Session", desc: "Pick a time that works. We'll send you a simple questionnaire to prepare." },
              { step: "2", icon: "📋", title: "Share Your Data", desc: "Securely share access to your QuickBooks or financial records." },
              { step: "3", icon: "🔍", title: "We Analyze Everything", desc: "Our team reviews your books for errors, missed deductions, and opportunities." },
              { step: "4", icon: "📊", title: "Get Your Report", desc: "Receive a detailed Financial Health Report with specific findings." },
              { step: "5", icon: "🚀", title: "Take Action", desc: "Choose to fix things yourself or let us handle it — no pressure either way." },
            ].map((s) => (
              <div key={s.step} className="text-center">
                <div className="w-14 h-14 rounded-full bg-teal/10 text-2xl flex items-center justify-center mx-auto mb-3">
                  {s.icon}
                </div>
                <div className="text-xs font-bold text-teal uppercase tracking-wider mb-1">Step {s.step}</div>
                <h3 className="font-heading font-bold text-navy text-base mb-2">{s.title}</h3>
                <p className="text-text-muted text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
          <Link href="/contact" className="btn-primary mt-10 inline-block">
            Book Your Free Health Check →
          </Link>
        </div>
      </section>

      {/* Section 6: Services Overview */}
      <section className="section-light py-16">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-navy mb-3">
              Professional Bookkeeping Services for Growing Businesses
            </h2>
            <p className="text-text-muted max-w-2xl mx-auto">
              We handle your books so you can focus on growth. Every service includes transparent pricing — no surprises, no hidden fees.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {services.map((s) => (
              <Link key={s.name} href={s.href} className="card group">
                <span className="text-3xl mb-3 block">{s.icon}</span>
                <h3 className="font-heading font-bold text-navy text-lg mb-2 group-hover:text-teal transition-colors">{s.name}</h3>
                <p className="text-text-muted text-sm mb-3">{s.desc}</p>
                <span className="text-teal text-sm font-semibold">Learn More →</span>
              </Link>
            ))}
          </div>
          <div className="text-center mt-10">
            <p className="text-text-muted mb-4">Not sure which service you need?</p>
            <Link href="/contact" className="btn-primary">Let&apos;s Talk — It&apos;s Free</Link>
          </div>
        </div>
      </section>

      {/* Section 7: Why Peacock */}
      <section className="section-navy py-16">
        <div className="max-w-[1200px] mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white text-center mb-10">
            Why Pittsburgh Business Owners Choose Peacock
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { icon: "💲", title: "Transparent Pricing", desc: "No surprises, no hidden fees. We publish our pricing because you deserve to know what you're paying before you call. Most bookkeeping firms won't do that." },
              { icon: "🔍", title: "We Find Money Others Miss", desc: "Our strategic bookkeeping has uncovered an average of $6,300 in missed deductions annually for our clients. Every transaction is optimized for tax savings." },
              { icon: "📍", title: "Local Pittsburgh Presence", desc: "Based in Cranberry Township, serving Pittsburgh, Wexford, Mars, Warrendale, and all of Western PA. We're your neighbor, not a faceless national chain." },
              { icon: "🛡️", title: "Satisfaction Guaranteed", desc: "Not happy with your first month? We'll make it right — guaranteed. Your financial peace of mind is our top priority." },
            ].map((b) => (
              <div key={b.title} className="card">
                <span className="text-3xl mb-3 block">{b.icon}</span>
                <h3 className="font-heading font-bold text-navy text-lg mb-2">{b.title}</h3>
                <p className="text-text-muted text-sm leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 8: Industries We Serve */}
      <section className="section-light py-16">
        <div className="max-w-[1200px] mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-navy mb-3">
            Specialized Expertise for Your Industry
          </h2>
          <p className="text-text-muted mb-10 max-w-2xl mx-auto">
            Every industry has unique financial challenges. We don&apos;t just do bookkeeping — we understand YOUR industry&apos;s specific needs.
          </p>
          <div className="grid grid-cols-3 md:grid-cols-9 gap-4">
            {industries.map((ind) => (
              <Link
                key={ind.name}
                href={`/industries#${ind.name.toLowerCase().replace(/\s/g, "-")}`}
                className="bg-white rounded-lg p-4 text-center hover:shadow-md transition-all hover:-translate-y-1 group"
              >
                <span className="text-2xl block mb-1">{ind.icon}</span>
                <span className="text-xs font-medium text-text-dark group-hover:text-teal transition-colors">{ind.name}</span>
              </Link>
            ))}
          </div>
          <Link href="/industries" className="text-teal font-semibold mt-8 inline-block hover:text-teal-dark transition-colors">
            See How We Serve Your Industry →
          </Link>
        </div>
      </section>

      {/* Section 9: Final CTA */}
      <section className="section-teal py-16">
        <div className="max-w-[1200px] mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
            Ready to Finally Get Control of Your Books?
          </h2>
          <p className="text-white/90 mb-8 text-lg max-w-xl mx-auto">
            Join 50+ Pittsburgh businesses who stopped losing money to bookkeeping mistakes.
          </p>
          <Link href="/contact" className="btn-white">
            Get Your Free Financial Health Check →
          </Link>
          <p className="text-white/70 text-sm mt-4">
            No commitment · No obligation · Results in 30 minutes
          </p>
        </div>
      </section>
    </>
  );
}
