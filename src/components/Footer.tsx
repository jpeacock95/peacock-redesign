import Link from "next/link";

const quickLinks = [
  { name: "About Us", href: "/about" },
  { name: "Our Services", href: "/services" },
  { name: "Pricing", href: "/pricing" },
  { name: "Blog", href: "/blog" },
  { name: "Contact Us", href: "/contact" },
  { name: "Testimonials", href: "/testimonials" },
];

const serviceLinks = [
  { name: "Monthly Bookkeeping", href: "/services#monthly-bookkeeping" },
  { name: "QuickBooks Setup & Training", href: "/services#quickbooks-setup" },
  { name: "Tax Preparation Support", href: "/services#tax-preparation" },
  { name: "Payroll Services", href: "/services#payroll" },
  { name: "Financial Analysis & Reporting", href: "/services#financial-analysis" },
  { name: "Fractional CFO Advisory", href: "/services#cfo-advisory" },
  { name: "Catch-Up Bookkeeping", href: "/services#catch-up-bookkeeping" },
];

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="max-w-[1200px] mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div>
            <h3 className="font-heading font-bold text-xl text-white mb-4">
              Peacock Bookkeeping Services
            </h3>
            <p className="text-gray-300 text-sm leading-relaxed mb-4">
              Professional bookkeeping services in Pittsburgh, PA. We help small
              businesses uncover hidden profits, eliminate bookkeeping errors, and
              take control of their finances.
            </p>
            <p className="text-gray-400 text-sm mb-4">Located in Cranberry Township, PA</p>
            <div className="flex items-center gap-3">
              <a href="#" aria-label="Facebook" className="text-gray-400 hover:text-teal transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>
              </a>
              <a href="#" aria-label="LinkedIn" className="text-gray-400 hover:text-teal transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
              </a>
              <a href="#" aria-label="Instagram" className="text-gray-400 hover:text-teal transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" /></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-bold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-gray-300 hover:text-teal transition-colors text-sm">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading font-bold text-white mb-4">Our Services</h4>
            <ul className="space-y-2">
              {serviceLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-gray-300 hover:text-teal transition-colors text-sm">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading font-bold text-white mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex items-start gap-2">
                <span className="mt-0.5">📞</span>
                <a href="tel:4125550187" className="hover:text-teal transition-colors">(412) 555-0187</a>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5">✉️</span>
                <a href="mailto:jordan@peacockbookkeepingservices.com" className="hover:text-teal transition-colors break-all">
                  jordan@peacockbookkeepingservices.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5">📍</span>
                Cranberry Township, PA 16066
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5">🕐</span>
                Mon–Fri: 8am–6pm EST
              </li>
            </ul>
            <div className="mt-6 pt-4 border-t border-white/10">
              <p className="text-xs text-gray-400 mb-2">Trusted Credentials</p>
              <div className="flex flex-wrap gap-2">
                <span className="bg-white/10 text-xs px-2.5 py-1 rounded">QuickBooks ProAdvisor</span>
                <span className="bg-white/10 text-xs px-2.5 py-1 rounded">MBA</span>
                <span className="bg-white/10 text-xs px-2.5 py-1 rounded">⭐ 5.0 Google</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 py-4 flex flex-col sm:flex-row justify-between items-center text-xs text-gray-400">
          <p>&copy; 2026 Peacock Bookkeeping Services LLC. All Rights Reserved.</p>
          <p className="mt-1 sm:mt-0">Cranberry Township, PA | Pittsburgh Metro Area</p>
        </div>
      </div>
    </footer>
  );
}
