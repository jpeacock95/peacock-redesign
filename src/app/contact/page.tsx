"use client";

import Link from "next/link";

const serviceOptions = [
  "Monthly Bookkeeping",
  "QuickBooks Setup & Training",
  "Tax Preparation Support",
  "Payroll Services",
  "Financial Analysis & Reporting",
  "CFO Advisory",
  "Catch-Up Bookkeeping",
  "Not Sure — Help Me Choose",
];

const revenueOptions = [
  "Under $10,000",
  "$10,000 – $50,000",
  "$50,000 – $100,000",
  "$100,000+",
  "Prefer not to say",
];

const referralOptions = [
  "Google Search",
  "Social Media",
  "Referral from a friend/colleague",
  "Blog article",
  "Other",
];

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="section-navy py-16 md:py-20">
        <div className="max-w-[1200px] mx-auto px-4 text-center">
          <span className="inline-block bg-teal/20 text-teal px-4 py-1.5 rounded-full text-sm font-medium mb-4">
            Get in Touch
          </span>
          <h1 className="text-3xl md:text-5xl font-heading font-bold text-white mb-4">
            Contact Us
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Whether you&apos;re looking for a bookkeeping partner, have a quick question, or
            want to schedule your free Financial Health Check — we&apos;d love to hear from you.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-white py-16">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Left - Contact Details */}
            <div>
              <h3 className="font-heading font-bold text-navy text-xl mb-3">
                Let&apos;s Make Bookkeeping Simple
              </h3>
              <p className="text-text-muted mb-8">
                We typically respond within 2 business hours during business hours. For the
                fastest response, book a call directly using the form.
              </p>

              <div className="space-y-5">
                <div className="flex items-start gap-3">
                  <span className="text-xl mt-0.5">📞</span>
                  <div>
                    <p className="font-bold text-sm text-navy">Phone</p>
                    <a href="tel:4125550187" className="text-text-muted hover:text-teal transition-colors">
                      (412) 555-0187
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-xl mt-0.5">✉️</span>
                  <div>
                    <p className="font-bold text-sm text-navy">Email</p>
                    <a href="mailto:jordan@peacockbookkeepingservices.com" className="text-text-muted hover:text-teal transition-colors">
                      jordan@peacockbookkeepingservices.com
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-xl mt-0.5">📍</span>
                  <div>
                    <p className="font-bold text-sm text-navy">Location</p>
                    <p className="text-text-muted">Cranberry Township, PA 16066</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-xl mt-0.5">🕐</span>
                  <div>
                    <p className="font-bold text-sm text-navy">Hours</p>
                    <p className="text-text-muted">Monday–Friday, 8:00 AM – 6:00 PM EST</p>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="mt-8 rounded-lg overflow-hidden border border-gray-200">
                <div className="bg-bg-light h-64 flex items-center justify-center text-text-muted">
                  <div className="text-center">
                    <span className="text-3xl block mb-2">📍</span>
                    <p className="text-sm font-medium">Cranberry Township, PA</p>
                    <p className="text-xs mt-1">Google Maps embed will go here</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right - Contact Form */}
            <div>
              <h3 className="font-heading font-bold text-navy text-xl mb-6">
                Schedule Your Free Consultation
              </h3>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-text-dark mb-1">First Name *</label>
                    <input type="text" required className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal/50 focus:border-teal" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-dark mb-1">Last Name *</label>
                    <input type="text" required className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal/50 focus:border-teal" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-dark mb-1">Email Address *</label>
                  <input type="email" required className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal/50 focus:border-teal" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-dark mb-1">Phone Number *</label>
                  <input type="tel" required className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal/50 focus:border-teal" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-dark mb-1">Service Interest *</label>
                  <select required className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal/50 focus:border-teal bg-white">
                    <option value="">Select a service...</option>
                    {serviceOptions.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-dark mb-1">Monthly Revenue Range</label>
                  <select className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal/50 focus:border-teal bg-white">
                    <option value="">Select range (optional)...</option>
                    {revenueOptions.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-dark mb-1">Message</label>
                  <textarea rows={4} className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal/50 focus:border-teal resize-none" placeholder="Tell us about your business and how we can help..." />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-dark mb-1">How Did You Hear About Us?</label>
                  <select className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal/50 focus:border-teal bg-white">
                    <option value="">Select (optional)...</option>
                    {referralOptions.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>

                <button type="submit" className="btn-primary w-full text-center">
                  Book My Free Consultation →
                </button>

                <p className="text-center text-xs text-text-muted mt-2">
                  Or schedule directly: <Link href="/contact" className="text-teal hover:underline">Book a Time on Our Calendar →</Link>
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
