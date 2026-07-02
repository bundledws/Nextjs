"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const stats = [
  { label: "Clients Served", value: "500+" },
  { label: "Keywords Ranked #1", value: "10K+" },
  { label: "Avg. Traffic Increase", value: "340%" },
  { label: "Years Experience", value: "10+" },
];

const services = [
  {
    title: "On-Page SEO",
    desc: "Optimize your website content, meta tags, headers, and internal linking structure to rank higher in search results.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    title: "Technical SEO",
    desc: "Improve site speed, mobile optimization, crawlability, and structured data to help search engines understand your site.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    title: "Content Marketing",
    desc: "Create data-driven content strategies that attract, engage, and convert your target audience at every funnel stage.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
      </svg>
    ),
  },
  {
    title: "Local SEO",
    desc: "Dominate local search results with Google Business Profile optimization, local citations, and review management.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    title: "Link Building",
    desc: "Acquire high-quality backlinks from authoritative sources to boost your domain authority and search rankings.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
      </svg>
    ),
  },
  {
    title: "SEO Audit",
    desc: "Comprehensive technical and content audits that uncover hidden opportunities and fix ranking blockers.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
];

const testimonials = [
  {
    name: "Sarah Mitchell",
    role: "CEO, TechVantage Inc.",
    quote: "RankRise transformed our online presence. We went from page 5 to #1 for our main keywords in just 4 months. Their data-driven approach is unmatched.",
    rating: 5,
  },
  {
    name: "James Rodriguez",
    role: "Marketing Director, Bloom Cosmetics",
    quote: "The team at RankRise doesn't just improve rankings—they drive real business results. Our organic revenue grew by 280% in the first year.",
    rating: 5,
  },
  {
    name: "Emily Chen",
    role: "Founder, GreenLeaf Organics",
    quote: "Working with RankRise was a game-changer. Their content strategy and technical SEO expertise helped us scale from zero to 100K monthly visitors.",
    rating: 5,
  },
];

const caseStudies = [
  {
    title: "E-Commerce Revenue Boost",
    result: "450% increase in organic traffic",
    industry: "E-Commerce",
    description:
      "A mid-sized online retailer struggling with visibility after a site migration. We rebuilt their SEO foundation from the ground up.",
  },
  {
    title: "SaaS Lead Generation",
    result: "12K+ new leads per month",
    industry: "SaaS",
    description:
      "A B2B SaaS company needed to scale their organic lead generation. We implemented a comprehensive content and technical SEO strategy.",
  },
  {
    title: "Local Business Domination",
    result: "300% increase in local calls",
    industry: "Local Services",
    description:
      "A multi-location service business wanted to dominate local search. We optimized their Google Business profiles and local citations.",
  },
];

export default function Home() {
  const [scrollRevealed, setScrollRevealed] = useState({});
  const [counts, setCounts] = useState({});

  useEffect(() => {
    const handleScroll = () => {
      const reveals = document.querySelectorAll(".reveal");
      reveals.forEach((el) => {
        const windowHeight = window.innerHeight;
        const elementTop = el.getBoundingClientRect().top;
        const elementVisible = 150;
        if (elementTop < windowHeight - elementVisible) {
          el.classList.add("visible");
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center pt-20 pb-16 overflow-hidden">
          {/* Background Gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-purple-50" />
          <div className="absolute top-20 right-0 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" />
          <div className="absolute bottom-20 left-0 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float stagger-2" />
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              {/* Left Content */}
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-6 animate-fade-in-up">
                  <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
                  Trusted by 500+ Businesses
                </div>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6 animate-fade-in-up stagger-1">
                  Dominate Search.
                  <br />
                  <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    Grow Your Business.
                  </span>
                </h1>
                <p className="text-lg sm:text-xl text-gray-600 leading-relaxed mb-8 max-w-lg animate-fade-in-up stagger-2">
                  RankRise is a data-driven SEO agency that helps businesses achieve top search rankings, drive qualified traffic, and scale revenue through proven organic strategies.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up stagger-3">
                  <Link
                    href="/contact"
                    className="px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-800 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-blue-900 shadow-xl shadow-blue-500/25 hover:shadow-blue-500/40 transition-all duration-300 text-center"
                  >
                    Get Your Free SEO Audit
                  </Link>
                  <Link
                    href="/case-studies"
                    className="px-8 py-4 bg-white text-gray-700 font-semibold rounded-xl border-2 border-gray-200 hover:border-blue-500 hover:text-blue-600 shadow-lg hover:shadow-xl transition-all duration-300 text-center"
                  >
                    View Case Studies
                  </Link>
                </div>
                {/* Trust Signals */}
                <div className="mt-10 flex flex-wrap items-center gap-6 text-sm text-gray-500 animate-fade-in-up stagger-4">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <span>4.9/5 from 200+ reviews</span>
                  <span className="hidden sm:inline text-gray-300">|</span>
                  <span>Featured on Search Engine Journal</span>
                </div>
              </div>

              {/* Right Hero Graphic */}
              <div className="relative hidden lg:block animate-fade-in-right">
                <div className="relative w-full aspect-square">
                  {/* Main Dashboard Mockup */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl shadow-2xl shadow-blue-500/20 overflow-hidden">
                    <div className="p-6">
                      <div className="flex items-center gap-2 mb-6">
                        <div className="w-3 h-3 bg-red-400 rounded-full" />
                        <div className="w-3 h-3 bg-yellow-400 rounded-full" />
                        <div className="w-3 h-3 bg-green-400 rounded-full" />
                      </div>
                      {/* Chart bars */}
                      <div className="space-y-4">
                        {[80, 65, 90, 45, 75].map((h, i) => (
                          <div key={i} className="flex items-center gap-3">
                            <div className="w-20 text-xs text-blue-200 font-mono">
                              KW-{2021 + i}
                            </div>
                            <div className="flex-1 bg-white/10 rounded-full h-4 overflow-hidden">
                              <div
                                className="h-full bg-gradient-to-r from-green-400 to-emerald-400 rounded-full transition-all duration-1000"
                                style={{ width: `${h}%` }}
                              />
                            </div>
                            <div className="w-10 text-xs text-blue-200 font-mono text-right">
                              #{11 - Math.floor(h / 9)}
                            </div>
                          </div>
                        ))}
                      </div>
                      {/* Growth Arrow */}
                      <div className="mt-6 p-4 bg-white/10 rounded-xl backdrop-blur-sm">
                        <div className="flex items-center justify-between text-white">
                          <span className="text-sm">Organic Traffic Growth</span>
                          <div className="flex items-center gap-1 text-green-300 font-semibold">
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                            </svg>
                            +340%
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Floating Elements */}
                  <div className="absolute -top-4 -right-4 w-24 h-24 bg-white rounded-2xl shadow-xl flex items-center justify-center animate-float">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-600">#1</div>
                      <div className="text-xs text-gray-500">Google</div>
                    </div>
                  </div>
                  <div className="absolute -bottom-4 -left-4 w-28 h-20 bg-white rounded-2xl shadow-xl flex items-center justify-center animate-float stagger-3">
                    <div className="text-center">
                      <div className="text-lg font-bold text-green-500">340%</div>
                      <div className="text-xs text-gray-500">Avg. Growth</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, i) => (
                <div
                  key={stat.label}
                  className={`text-center reveal stagger-${i + 1}`}
                >
                  <div className="text-3xl sm:text-4xl font-bold text-white mb-2">
                    {stat.value}
                  </div>
                  <div className="text-blue-200 text-sm sm:text-base">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services Preview */}
        <section className="py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
                What We Do
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 mb-4">
                Full-Service SEO Solutions
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                From technical audits to content strategy, we provide end-to-end SEO services that deliver measurable results.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {services.map((service, i) => (
                <div
                  key={service.title}
                  className={`group p-6 lg:p-8 bg-white rounded-2xl border border-gray-100 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300 reveal stagger-${(i % 3) + 1}`}
                >
                  <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-4 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                    {service.icon}
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{service.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    {service.desc}
                  </p>
                </div>
              ))}
            </div>
            <div className="text-center mt-12 reveal">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 shadow-lg shadow-blue-500/25 transition-all duration-300"
              >
                View All Services
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </div>
        </section>

        {/* Case Studies */}
        <section className="py-20 lg:py-28 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
                Success Stories
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 mb-4">
                Proven Results for Our Clients
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                Real data. Real growth. Our case studies speak for themselves.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {caseStudies.map((cs, i) => (
                <div
                  key={cs.title}
                  className={`bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 reveal stagger-${i + 1}`}
                >
                  <div className="h-48 bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                    <span className="text-white/90 font-semibold text-lg px-4 text-center">
                      {cs.industry}
                    </span>
                  </div>
                  <div className="p-6 lg:p-8">
                    <span className="inline-block px-3 py-1 bg-blue-50 text-blue-600 text-xs font-semibold rounded-full mb-3">
                      {cs.industry}
                    </span>
                    <h3 className="text-lg font-semibold mb-2">{cs.title}</h3>
                    <p className="text-gray-500 text-sm mb-4">{cs.description}</p>
                    <div className="bg-green-50 rounded-lg p-3">
                      <span className="text-green-700 font-semibold text-sm">
                        {cs.result}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center mt-12 reveal">
              <Link
                href="/case-studies"
                className="inline-flex items-center gap-2 px-8 py-4 border-2 border-blue-600 text-blue-600 font-semibold rounded-xl hover:bg-blue-600 hover:text-white transition-all duration-300"
              >
                View All Case Studies
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
                Testimonials
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 mb-4">
                What Our Clients Say
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                Don't take our word for it. Here's what our clients have to say about working with RankRise.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((t, i) => (
                <div
                  key={t.name}
                  className={`bg-white rounded-2xl p-8 border border-gray-100 shadow-lg hover:shadow-xl transition-shadow duration-300 reveal stagger-${i + 1}`}
                >
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(t.rating)].map((_, i) => (
                      <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed mb-6">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                      {t.name.split(" ").map((n) => n[0]).join("")}
                    </div>
                    <div>
                      <div className="font-semibold text-sm">{t.name}</div>
                      <div className="text-gray-500 text-xs">{t.role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 lg:py-28 bg-gradient-to-r from-blue-600 to-blue-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 reveal">
              Ready to Dominate Search Rankings?
            </h2>
            <p className="text-blue-100 text-lg max-w-2xl mx-auto mb-8 reveal stagger-1">
              Get a free SEO audit and discover exactly what's holding your website back from the top of Google.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-10 py-4 bg-white text-blue-700 font-bold rounded-xl hover:bg-blue-50 shadow-xl transition-all duration-300 reveal stagger-2"
            >
              Get Your Free SEO Audit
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