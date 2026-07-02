"use client";
import { useEffect } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const caseStudies = [
  {
    title: "E-Commerce Traffic Transformation",
    client: "ShopMax (Fashion Retailer)",
    industry: "E-Commerce",
    challenge: "After a complete site migration, ShopMax lost 80% of their organic traffic. Rankings plummeted, and revenue dropped by 60%. They needed urgent recovery and growth.",
    solution: "We executed a comprehensive recovery plan: technical SEO audit and fixes, content restoration with improvements, new information architecture, link reclamation campaign, and a 6-month content build-out.",
    results: [
      { metric: "Organic Traffic", value: "+450%", change: "positive" },
      { metric: "Revenue (Organic)", value: "+320%", change: "positive" },
      { metric: "Keywords in Top 3", value: "847", change: "positive" },
      { metric: "Page Load Speed", value: "1.2s", change: "positive" },
    ],
    timeline: "12 months",
    color: "from-blue-500 to-indigo-600",
  },
  {
    title: "SaaS Lead Generation Scale-Up",
    client: "DataFlow Analytics (B2B SaaS)",
    industry: "SaaS",
    challenge: "DataFlow had a great product but relied entirely on paid ads. CAC was skyrocketing, and they needed organic channels to generate qualified leads at scale.",
    solution: "We built a comprehensive content engine: 50+ SEO-optimized pillar pages and blog posts, technical SEO overhaul, programmatic SEO for product-led content, strategic link building, and conversion optimization on key landing pages.",
    results: [
      { metric: "Monthly Organic Leads", value: "12,400+", change: "positive" },
      { metric: "Demo Requests", value: "+280%", change: "positive" },
      { metric: "Organic CTR", value: "8.7%", change: "positive" },
      { metric: "Cost Per Lead", value: "-72%", change: "positive" },
    ],
    timeline: "14 months",
    color: "from-purple-500 to-pink-600",
  },
  {
    title: "Local Multi-Location Dominance",
    client: "PrimeService (Home Services)",
    industry: "Local Services",
    challenge: "A home services company with 25 locations was barely visible in local search. Each location had inconsistent Google Business profiles and zero local citations.",
    solution: "We standardized and optimized all 25 Google Business Profiles, built 500+ local citations across all locations, implemented a review generation system (250+ reviews), created location-specific landing pages, and executed a local link building strategy.",
    results: [
      { metric: "Local Pack Appearances", value: "+340%", change: "positive" },
      { metric: "Phone Calls (Monthly)", value: "+300%", change: "positive" },
      { metric: "Form Submissions", value: "+210%", change: "positive" },
      { metric: "Map Directions Clicks", value: "+180%", change: "positive" },
    ],
    timeline: "8 months",
    color: "from-green-500 to-teal-600",
  },
  {
    title: "Enterprise SEO Overhaul",
    client: "FinCorp (Financial Services)",
    industry: "Finance",
    challenge: "A Fortune 500 financial services company had 10,000+ pages but only 5% were indexed. Duplicate content, thin pages, and technical debt were crippling their organic visibility.",
    solution: "We conducted a massive technical SEO cleanup: consolidated 10K+ pages into 2K high-quality pages, implemented canonical tags and hreflang, improved site architecture, created a content hub strategy, and built high-authority backlinks through digital PR.",
    results: [
      { metric: "Indexed Pages", value: "2,100", change: "positive" },
      { metric: "Organic Traffic", value: "+190%", change: "positive" },
      { metric: "Domain Authority", value: "72", change: "positive" },
      { metric: "Bounce Rate", value: "-35%", change: "positive" },
    ],
    timeline: "18 months",
    color: "from-orange-500 to-red-600",
  },
  {
    title: "Content-First Startup Launch",
    client: "GreenLeaf (Organic Food Delivery)",
    industry: "Food & Beverage",
    challenge: "A startup launching in a competitive market needed to build brand authority and organic traffic from scratch with zero domain authority and no backlinks.",
    solution: "We executed a content-first SEO strategy: comprehensive keyword research targeting informational intent, 100+ articles in the first year, strategic internal linking, guest posting on authority food blogs, and social media integration for content amplification.",
    results: [
      { metric: "Monthly Visitors", value: "100K+", change: "positive" },
      { metric: "Email Subscribers", value: "15,000+", change: "positive" },
      { metric: "Keyword Rankings", value: "2,300+", change: "positive" },
      { metric: "Conversion Rate", value: "4.2%", change: "positive" },
    ],
    timeline: "10 months",
    color: "from-emerald-500 to-cyan-600",
  },
  {
    title: "International SEO Expansion",
    client: "GlobalTech (B2B Software)",
    industry: "Technology",
    challenge: "A B2B software company wanted to expand into 8 new international markets but had no multilingual SEO strategy, duplicate content issues across language versions, and poor international visibility.",
    solution: "We implemented a full international SEO strategy: hreflang implementation, translated and localized content for 8 languages, country-specific keyword research, local link building in each market, and regional technical SEO optimization.",
    results: [
      { metric: "International Traffic", value: "+520%", change: "positive" },
      { metric: "New Markets Ranked", value: "8/8", change: "positive" },
      { metric: "Global Leads", value: "+410%", change: "positive" },
      { metric: "Avg. Position (Intl)", value: "4.2", change: "positive" },
    ],
    timeline: "16 months",
    color: "from-cyan-500 to-blue-600",
  },
];

export default function CaseStudies() {
  useEffect(() => {
    const handleScroll = () => {
      document.querySelectorAll(".reveal").forEach((el) => {
        const windowHeight = window.innerHeight;
        const elementTop = el.getBoundingClientRect().top;
        if (elementTop < windowHeight - 150) el.classList.add("visible");
      });
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <Header />
      <main className="flex-1 pt-20">
        {/* Hero */}
        <section className="py-16 lg:py-24 bg-gradient-to-br from-blue-50 via-white to-purple-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">Case Studies</span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mt-3 mb-6">
              Real Results. Real Growth.
            </h1>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">
              Explore detailed case studies that showcase how we've helped businesses across industries achieve measurable SEO success. Every number is real, every result is verified.
            </p>
          </div>
        </section>

        {/* Results Overview */}
        <section className="py-12 bg-white border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { label: "Total Campaigns", value: "1,200+" },
                { label: "Avg. Traffic Increase", value: "340%" },
                { label: "Avg. ROI", value: "850%" },
                { label: "Client Retention", value: "99%" },
              ].map((s) => (
                <div key={s.label} className="text-center reveal">
                  <div className="text-3xl sm:text-4xl font-bold text-blue-600 mb-1">{s.value}</div>
                  <div className="text-gray-500 text-sm">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Case Studies */}
        <section className="py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
            {caseStudies.map((cs, i) => (
              <div key={cs.title} className={`reveal ${i > 0 ? "pt-16 border-t border-gray-100" : ""}`}>
                <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
                  {/* Content */}
                  <div className="lg:col-span-3">
                    <span className="inline-block px-3 py-1 bg-blue-50 text-blue-600 text-xs font-semibold rounded-full mb-3">
                      {cs.industry}
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-bold mb-2">{cs.title}</h2>
                    <p className="text-gray-500 text-sm mb-4">Client: {cs.client}</p>
                    
                    <div className="mb-4">
                      <h3 className="font-semibold text-sm uppercase tracking-wider text-gray-400 mb-2">The Challenge</h3>
                      <p className="text-gray-600 leading-relaxed">{cs.challenge}</p>
                    </div>
                    
                    <div className="mb-6">
                      <h3 className="font-semibold text-sm uppercase tracking-wider text-gray-400 mb-2">Our Solution</h3>
                      <p className="text-gray-600 leading-relaxed">{cs.solution}</p>
                    </div>

                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span className="flex items-center gap-1">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {cs.timeline}
                      </span>
                    </div>
                  </div>

                  {/* Results */}
                  <div className={`lg:col-span-2 bg-gradient-to-br ${cs.color} rounded-2xl p-6 lg:p-8 shadow-xl`}>
                    <h3 className="text-white font-bold text-lg mb-4">Key Results</h3>
                    <div className="space-y-4">
                      {cs.results.map((r) => (
                        <div key={r.metric} className="flex items-center justify-between text-white">
                          <span className="text-sm text-blue-100">{r.metric}</span>
                          <span className="font-bold text-lg">{r.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 reveal">Want Results Like These?</h2>
            <p className="text-blue-100 text-lg max-w-2xl mx-auto mb-8 reveal stagger-1">
              Let's discuss how we can achieve similar—or better—results for your business.
            </p>
            <Link href="/contact" className="inline-flex items-center gap-2 px-10 py-4 bg-white text-blue-700 font-bold rounded-xl hover:bg-blue-50 shadow-xl transition-all reveal stagger-2">
              Start Your Success Story
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}