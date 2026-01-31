"use client";

import { useState } from "react";
import Link from "next/link";

const services = [
  { name: "Monthly Bookkeeping", href: "/services#monthly-bookkeeping" },
  { name: "QuickBooks Setup & Training", href: "/services#quickbooks-setup" },
  { name: "Tax Preparation Support", href: "/services#tax-preparation" },
  { name: "Payroll Services", href: "/services#payroll" },
  { name: "Financial Analysis & Reporting", href: "/services#financial-analysis" },
  { name: "Fractional CFO Advisory", href: "/services#cfo-advisory" },
  { name: "Catch-Up Bookkeeping", href: "/services#catch-up-bookkeeping" },
];

const locationLinks = [
  "Cranberry Township",
  "Pittsburgh",
  "Wexford",
  "Mars",
  "Warrendale",
  "Western PA",
];

const industryLinks = [
  { name: "Construction", href: "/industries#construction" },
  { name: "Real Estate", href: "/industries#real-estate" },
  { name: "Food Service", href: "/industries#food-service" },
  { name: "Professional Services", href: "/industries#professional-services" },
  { name: "Retail", href: "/industries#retail" },
  { name: "Healthcare", href: "/industries#healthcare" },
  { name: "Manufacturing", href: "/industries#manufacturing" },
  { name: "Home Services", href: "/industries#home-services" },
  { name: "Nonprofits", href: "/industries#nonprofits" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [whoWeServeOpen, setWhoWeServeOpen] = useState(false);

  return (
    <header className="w-full z-50 relative">
      {/* Top Bar */}
      <div className="bg-navy text-white text-sm">
        <div className="max-w-[1200px] mx-auto px-4 py-2 flex justify-between items-center">
          <div className="flex items-center gap-4 flex-wrap">
            <a href="tel:4125550187" className="flex items-center gap-1.5 hover:text-teal transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
              (412) 555-0187
            </a>
            <a href="mailto:jordan@peacockbookkeepingservices.com" className="flex items-center gap-1.5 hover:text-teal transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
              jordan@peacockbookkeepingservices.com
            </a>
          </div>
          <div className="hidden sm:flex items-center gap-3">
            <a href="#" aria-label="Facebook" className="hover:text-teal transition-colors">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>
            </a>
            <a href="#" aria-label="LinkedIn" className="hover:text-teal transition-colors">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
            </a>
            <a href="#" aria-label="Instagram" className="hover:text-teal transition-colors">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" /></svg>
            </a>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <nav className="bg-white sticky top-0 z-50 shadow-sm">
        <div className="max-w-[1200px] mx-auto px-4 flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="font-heading font-bold text-navy text-lg leading-tight">
            Peacock<br className="hidden sm:block" /> Bookkeeping
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-6">
            <Link href="/about" className="text-text-dark hover:text-teal transition-colors font-medium text-sm">About</Link>

            {/* Services Dropdown */}
            <div className="relative group">
              <button className="text-text-dark hover:text-teal transition-colors font-medium text-sm flex items-center gap-1">
                Services
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </button>
              <div className="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <div className="bg-white rounded-lg shadow-lg border border-gray-100 py-2 w-64">
                  {services.map((s) => (
                    <Link key={s.name} href={s.href} className="block px-4 py-2 text-sm text-text-dark hover:bg-bg-light hover:text-teal transition-colors">
                      {s.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Link href="/pricing" className="text-text-dark hover:text-teal transition-colors font-medium text-sm">Pricing</Link>

            {/* Who We Serve Dropdown */}
            <div className="relative group">
              <button className="text-text-dark hover:text-teal transition-colors font-medium text-sm flex items-center gap-1">
                Who We Serve
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </button>
              <div className="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <div className="bg-white rounded-lg shadow-lg border border-gray-100 py-4 px-4 w-[480px] grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-text-muted font-semibold mb-2 px-2">By Location</p>
                    {locationLinks.map((loc) => (
                      <Link key={loc} href="/industries" className="block px-2 py-1.5 text-sm text-text-dark hover:text-teal transition-colors">
                        {loc}
                      </Link>
                    ))}
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-text-muted font-semibold mb-2 px-2">By Industry</p>
                    {industryLinks.map((ind) => (
                      <Link key={ind.name} href={ind.href} className="block px-2 py-1.5 text-sm text-text-dark hover:text-teal transition-colors">
                        {ind.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <Link href="/blog" className="text-text-dark hover:text-teal transition-colors font-medium text-sm">Blog</Link>
            <Link href="/contact" className="text-text-dark hover:text-teal transition-colors font-medium text-sm">Contact</Link>
          </div>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <Link href="/contact" className="btn-primary text-sm !py-2.5 !px-5 hidden sm:inline-block">
              Free Health Check
            </Link>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 text-navy"
              aria-label="Toggle menu"
            >
              {mobileOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100 px-4 py-4 space-y-1">
            <Link href="/about" onClick={() => setMobileOpen(false)} className="block py-2 text-text-dark hover:text-teal font-medium">About</Link>

            <button
              onClick={() => setServicesOpen(!servicesOpen)}
              className="w-full flex items-center justify-between py-2 text-text-dark hover:text-teal font-medium"
            >
              Services
              <svg className={`w-4 h-4 transition-transform ${servicesOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
            </button>
            {servicesOpen && (
              <div className="pl-4 space-y-1">
                {services.map((s) => (
                  <Link key={s.name} href={s.href} onClick={() => setMobileOpen(false)} className="block py-1.5 text-sm text-text-muted hover:text-teal">
                    {s.name}
                  </Link>
                ))}
              </div>
            )}

            <Link href="/pricing" onClick={() => setMobileOpen(false)} className="block py-2 text-text-dark hover:text-teal font-medium">Pricing</Link>

            <button
              onClick={() => setWhoWeServeOpen(!whoWeServeOpen)}
              className="w-full flex items-center justify-between py-2 text-text-dark hover:text-teal font-medium"
            >
              Who We Serve
              <svg className={`w-4 h-4 transition-transform ${whoWeServeOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
            </button>
            {whoWeServeOpen && (
              <div className="pl-4 space-y-1">
                <p className="text-xs uppercase tracking-wider text-text-muted font-semibold pt-1">By Industry</p>
                {industryLinks.map((ind) => (
                  <Link key={ind.name} href={ind.href} onClick={() => setMobileOpen(false)} className="block py-1.5 text-sm text-text-muted hover:text-teal">
                    {ind.name}
                  </Link>
                ))}
              </div>
            )}

            <Link href="/blog" onClick={() => setMobileOpen(false)} className="block py-2 text-text-dark hover:text-teal font-medium">Blog</Link>
            <Link href="/contact" onClick={() => setMobileOpen(false)} className="block py-2 text-text-dark hover:text-teal font-medium">Contact</Link>

            <Link href="/contact" onClick={() => setMobileOpen(false)} className="btn-primary text-sm text-center block mt-3">
              Free Health Check
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
