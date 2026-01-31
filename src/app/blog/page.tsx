"use client";

import Link from "next/link";

const categories = [
  "All",
  "Bookkeeping Tips",
  "Tax Preparation",
  "QuickBooks",
  "Small Business Finance",
  "Industry Guides",
  "Pittsburgh Business",
];

const featuredPost = {
  title: "The Complete Small Business Tax Deduction Checklist for 2026",
  excerpt: "Don't leave money on the table. Here are the most commonly missed deductions that could save your Pittsburgh business thousands this tax season.",
  category: "Tax Preparation",
  date: "January 28, 2026",
  readTime: "8 min read",
};

const posts = [
  { title: "5 Signs Your Bookkeeping Is Costing You Money", excerpt: "If any of these red flags sound familiar, your business may be losing thousands annually without you knowing.", category: "Bookkeeping Tips", date: "January 20, 2026" },
  { title: "QuickBooks Online vs Desktop: Which Is Right for Your Business?", excerpt: "We break down the pros, cons, and pricing of both platforms to help you choose the right fit.", category: "QuickBooks", date: "January 15, 2026" },
  { title: "How Pittsburgh Construction Companies Can Save on Taxes", excerpt: "Industry-specific tax strategies for construction businesses in the Pittsburgh area.", category: "Industry Guides", date: "January 10, 2026" },
  { title: "Why Transparent Pricing Matters in Bookkeeping", excerpt: "How hidden fees and hourly billing hurt small businesses — and what to look for instead.", category: "Small Business Finance", date: "January 5, 2026" },
  { title: "Monthly Bookkeeping Checklist for Small Business Owners", excerpt: "Follow this step-by-step checklist to keep your books clean and tax-ready all year long.", category: "Bookkeeping Tips", date: "December 28, 2025" },
  { title: "How to Prepare for Tax Season Without the Stress", excerpt: "Start now with these simple steps to make this the easiest tax season your business has ever had.", category: "Tax Preparation", date: "December 20, 2025" },
  { title: "The Benefits of Hiring a Local Pittsburgh Bookkeeper", excerpt: "Why local expertise matters for your business and how it can save you money.", category: "Pittsburgh Business", date: "December 15, 2025" },
  { title: "Understanding Cash Flow: A Guide for Small Business Owners", excerpt: "Cash flow is the lifeblood of your business. Here's how to manage it effectively.", category: "Small Business Finance", date: "December 10, 2025" },
  { title: "Common QuickBooks Mistakes and How to Avoid Them", excerpt: "These common setup and usage errors could be costing your business time and money.", category: "QuickBooks", date: "December 5, 2025" },
];

export default function BlogPage() {
  return (
    <>
      {/* Hero */}
      <section className="section-navy py-16 md:py-20">
        <div className="max-w-[1200px] mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-5xl font-heading font-bold text-white mb-4">
            Bookkeeping Tips & Insights for Small Businesses
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Expert advice on bookkeeping, tax preparation, QuickBooks, and small business
            finance from Pittsburgh&apos;s profit-finding bookkeeper.
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="bg-white border-b border-gray-200 sticky top-16 z-30">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="flex gap-2 overflow-x-auto py-3 -mx-4 px-4">
            {categories.map((cat, i) => (
              <button
                key={cat}
                className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  i === 0
                    ? "bg-teal text-white"
                    : "bg-bg-light text-text-muted hover:bg-gray-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="section-white py-12">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="card grid md:grid-cols-2 gap-6 items-center">
            <div className="bg-bg-light rounded-lg h-48 md:h-64 flex items-center justify-center text-text-muted">
              <div className="text-center">
                <span className="text-4xl block mb-2">📝</span>
                <p className="text-sm">Featured Article Image</p>
              </div>
            </div>
            <div>
              <span className="inline-block bg-teal/10 text-teal text-xs font-bold px-3 py-1 rounded-full mb-3">
                {featuredPost.category}
              </span>
              <h2 className="font-heading font-bold text-navy text-xl md:text-2xl mb-3">
                {featuredPost.title}
              </h2>
              <p className="text-text-muted text-sm mb-4">{featuredPost.excerpt}</p>
              <div className="flex items-center gap-4 text-xs text-text-muted mb-4">
                <span>{featuredPost.date}</span>
                <span>{featuredPost.readTime}</span>
              </div>
              <span className="text-teal font-semibold text-sm cursor-pointer hover:text-teal-dark transition-colors">
                Read Article →
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="section-light py-16">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-6">
            {posts.map((post) => (
              <div key={post.title} className="card group cursor-pointer">
                <div className="bg-bg-light rounded-lg h-40 flex items-center justify-center text-text-muted mb-4">
                  <span className="text-3xl">📄</span>
                </div>
                <span className="inline-block bg-teal/10 text-teal text-xs font-bold px-2.5 py-0.5 rounded-full mb-2">
                  {post.category}
                </span>
                <h3 className="font-heading font-bold text-navy text-base mb-2 group-hover:text-teal transition-colors">
                  {post.title}
                </h3>
                <p className="text-text-muted text-sm mb-3 line-clamp-2">{post.excerpt}</p>
                <div className="flex items-center justify-between text-xs text-text-muted">
                  <span>{post.date}</span>
                  <span className="text-teal font-semibold">Read More →</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Email Capture */}
      <section className="section-white py-16">
        <div className="max-w-[600px] mx-auto px-4 text-center">
          <h3 className="text-xl md:text-2xl font-heading font-bold text-navy mb-3">
            Get Bookkeeping Tips in Your Inbox
          </h3>
          <p className="text-text-muted text-sm mb-6">
            Join 100+ business owners who get our weekly tips on saving money, reducing tax
            burden, and growing their business.
          </p>
          <form className="flex gap-3" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal/50 focus:border-teal"
            />
            <button type="submit" className="btn-primary text-sm !py-2.5">Subscribe</button>
          </form>
        </div>
      </section>

      {/* CTA */}
      <section className="section-teal py-12">
        <div className="max-w-[1200px] mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-heading font-bold text-white mb-4">
            Want Personalized Financial Advice?
          </h2>
          <Link href="/contact" className="btn-white inline-block">
            Get Your Free Financial Health Check →
          </Link>
        </div>
      </section>
    </>
  );
}
