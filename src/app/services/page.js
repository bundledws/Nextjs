"use client";
import { useEffect } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const services = [
  {
    title: "On-Page SEO",
    tagline: "Optimize every page for maximum visibility",
    desc: "We meticulously optimize every element on your website—from meta tags and headers to content structure and internal linking. Our on-page SEO ensures search engines understand and rank your pages for the right keywords.",
    features: [
      "Meta title & description optimization",
      "Header tag restructuring (H1-H6)",
      "Keyword-optimized content",
      "Image alt text optimization",
      "Internal linking strategy",
      "Schema markup implementation",
    ],
    price: "From $1,500/mo",
    color: "blue",
  },
  {
    title: "Technical SEO",
    tagline: "Build a flawless technical foundation",
    desc: "We audit and fix all technical aspects of your website to ensure search engines can crawl, index, and render your pages efficiently. A technically sound website is the bedrock of any successful SEO strategy.",
    features: [
      "Site speed optimization",
      "Mobile-friendliness audit",
      "Crawl budget optimization",
      "XML sitemap management",
      "Robots.txt configuration",
      "Core Web Vitals improvement",
    ],
    price: "From $2,000/mo",
    color: "purple",
  },
  {
    title: "Content Marketing",
    tagline: "Create content that ranks and converts",
    desc: "Our data-driven content strategy creates high-quality, authoritative content that attracts your target audience at every stage of the buyer's journey. We don't just write—we create assets that drive traffic and conversions.",
    features: [
      "Content strategy development",
      "Keyword research & clustering",
      "Long-form pillar content",
      "Blog post writing & optimization",
      "Content gap analysis",
      "Performance tracking & iteration",
    ],
    price: "From $2,500/mo",
    color: "green",
  },
  {
    title: "Local SEO",
    tagline: "Dominate local search results",
    desc: "We help local businesses appear in Google's Local Pack, Google Maps, and local organic results. Our local SEO strategies drive foot traffic, phone calls, and form submissions from customers in your area.",
    features: [
      "Google Business Profile optimization",
      "Local citation building",
      "Review management & generation",
      "Local keyword targeting",
      "NAP consistency audit",
      "Local link building",
    ],
    price: "From $1,200/mo",
    color: "orange",
  },
  {
    title: "Link Building",
    tagline: "Earn authority-building backlinks",
    desc: "Our white-hat link building strategies acquire high-quality backlinks from authoritative, relevant websites. We focus on earning links that drive referral traffic and boost your domain authority.",
    features: [
      "Competitor backlink analysis",
      "Digital PR campaigns",
      "Guest posting on authority sites",
      "Broken link building",
      "Resource page link building",
      "HARO/ journalist outreach",
    ],
    price: "From $1,800/mo",
    color: "red",
  },
  {
    title: "SEO Audit",
    tagline: "Uncover hidden opportunities",
    desc: "Our comprehensive SEO audits leave no stone unturned. We analyze every aspect of your website's SEO health and provide a prioritized roadmap for improvement with clear ROI projections.",
    features: [
      "Technical SEO audit",
      "On-page analysis",
      "Backlink profile audit",
      "Competitor analysis",
      "Keyword opportunity analysis",
      "Prioritized action plan",
    ],
    price: "From $999 one-time",
    color: "teal",
  },
];

const pricingPlans = [
  {
    name: "Starter",
    price: "$1,499",
    period: "/month",
    desc: "Perfect for small businesses looking to establish a strong SEO foundation.",
    features: [
      "Up to 20 keywords tracked",
      "On-page optimization",
      "Monthly content (2 posts)",
      "Technical SEO audit",
      "Monthly performance report",
      "Email support",
    ],
    popular: false,
  },
  {
    name: "Growth",
    price: "$3,499",
    period: "/month",
    desc: "Ideal for growing businesses ready to scale their organic presence.",
    features: [
      "Up to 50 keywords tracked",
      "Full on-page & technical SEO",
      "Monthly content (4 posts)",
      "Link building (up to 5 links)",
      "Local SEO optimization",
      "Bi-weekly strategy calls",
      "Priority support",
    ],
    popular: true,
  },
  {
    name: "Enterprise",
    price: "$6,999",
    period: "/month",
    desc: "For established businesses and enterprises requiring comprehensive SEO at scale.",
    features: [
      "Unlimited keyword tracking",
      "Full-service SEO management",
      "Monthly content (8+ posts)",
      "Aggressive link building",
      "Content strategy & PR",
      "Dedicated account manager",
      "Weekly strategy calls",
      "24/7 priority support",
    ],
    popular: false,
  },
];

const faqs = [
  {
    q: "How long does it take to see SEO results?",
    a: "SEO is a long-term investment. Most clients start seeing meaningful improvements in 3-6 months, with significant results typically achieved within 6-12 months. The timeline depends on your industry competitiveness, current website health, and the scope of work required.",
  },
  {
    q: "Do you guarantee #1 rankings?",
    a: "No reputable SEO agency can guarantee #1 rankings, as search algorithms are complex and constantly evolving. However, we guarantee measurable improvements in key metrics like organic traffic, keyword rankings, and conversions based on our proven methodology.",
  },
  {
    q: "What industries do you specialize in?",
    a: "We work with businesses across a wide range of industries including e-commerce, SaaS, healthcare, real estate, legal, financial services, and local service businesses. Our strategies are tailored to each industry's unique competitive landscape.",
  },
  {
    q: "Do you work with international businesses?",
    a: "Yes! We have experience with multi-language and multi-country SEO campaigns. Our team can help you target audiences in different regions with localized SEO strategies that respect cultural and linguistic nuances.",
  },
  {
    q: "What tools do you use for SEO?",
    a: "We use enterprise-grade SEO tools including Ahrefs, SEMrush, Google Search Console, Google Analytics, Screaming Frog, and custom-built analytics dashboards to track and optimize your campaign performance.",
  },
];

export default function Services() {
  useEffect(() => {
    const handleScroll = () => {
      document.querySelectorAll(".reveal").forEach((el) => {
        const windowHeight = window.innerHeight;
        const elementTop = el.getBoundingClientRect().top;
        if (elementTop < windowHeight - 150) {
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
      <main className="flex-1 pt-20">
        {/* Hero */}
        <section className="py-16 lg:py-24 bg-gradient-to-br from-blue-50 via-white to-purple-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">Our Services</span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mt-3 mb-6">
              Comprehensive SEO Services
            </h1>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">
              From technical audits to content strategy, we provide end-to-end SEO solutions that drive measurable results. Every service is data-driven, transparent, and tailored to your business goals.
            </p>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
            {services.map((service, i) => (
              <div
                key={service.title}
                className={`grid lg:grid-cols-2 gap-12 lg:gap-16 items-center reveal ${i % 2 === 1 ? "lg:grid-flow-dense" : ""}`}
              >
                <div className={i % 2 === 1 ? "lg:col-start-2" : ""}>
                  <span className={`inline-block px-3 py-1 bg-${service.color}-50 text-${service.color}-600 text-xs font-semibold rounded-full mb-3`}>
                    {service.price}
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-bold mb-2">{service.title}</h2>
                  <p className="text-blue-600 font-medium mb-4">{service.tagline}</p>
                  <p className="text-gray-600 leading-relaxed mb-6">{service.desc}</p>
                  <ul className="space-y-3 mb-8">
                    {service.features.map((f) => (
                      <li key={f} className="flex items-start gap-3">
                        <svg className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-gray-600">{f}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-all"
                  >
                    Get Started
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                </div>
                <div className={`bg-gradient-to-br from-${service.color}-500 to-${service.color}-700 rounded-3xl p-8 lg:p-12 shadow-2xl ${i % 2 === 1 ? "lg:col-start-1" : ""}`}>
                  <div className="aspect-square max-w-md mx-auto flex items-center justify-center">
                    <div className="text-center text-white">
                      <div className="text-6xl font-bold mb-2">{service.price.split(" ")[1]}</div>
                      <div className="text-white/80 text-lg">Starting price</div>
                      <div className="mt-6 w-16 h-1 bg-white/30 mx-auto rounded-full" />
                      <div className="mt-6 text-white/90 text-sm max-w-xs mx-auto">
                        Custom pricing available for enterprise needs
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Pricing */}
        <section className="py-20 lg:py-28 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">Pricing</span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 mb-4">Simple, Transparent Pricing</h2>
              <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                No hidden fees. No surprises. Choose the plan that fits your business needs, and we'll handle the rest.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {pricingPlans.map((plan) => (
                <div
                  key={plan.name}
                  className={`relative bg-white rounded-2xl p-8 shadow-lg border-2 transition-all duration-300 hover:shadow-xl reveal ${
                    plan.popular ? "border-blue-500 shadow-blue-500/10" : "border-gray-100"
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-blue-600 text-white text-xs font-semibold rounded-full">
                      Most Popular
                    </div>
                  )}
                  <h3 className="text-xl font-bold mb-1">{plan.name}</h3>
                  <div className="flex items-baseline gap-1 mb-2">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    <span className="text-gray-500">{plan.period}</span>
                  </div>
                  <p className="text-gray-500 text-sm mb-6">{plan.desc}</p>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-3 text-sm">
                        <svg className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-gray-600">{f}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/contact"
                    className={`block text-center py-3 rounded-xl font-semibold transition-all ${
                      plan.popular
                        ? "bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-500/25"
                        : "bg-gray-50 text-gray-700 hover:bg-gray-100 border border-gray-200"
                    }`}
                  >
                    Get Started
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-20 lg:py-28">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">FAQ</span>
              <h2 className="text-3xl sm:text-4xl font-bold mt-3 mb-4">Frequently Asked Questions</h2>
            </div>
            <div className="space-y-4">
              {faqs.map((faq, i) => (
                <details key={i} className="group bg-white rounded-xl border border-gray-100 shadow-sm open:shadow-md transition-all">
                  <summary className="flex items-center justify-between p-5 cursor-pointer list-none">
                    <span className="font-semibold text-sm sm:text-base pr-4">{faq.q}</span>
                    <svg className="w-5 h-5 text-gray-400 group-open:rotate-180 transition-transform flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </summary>
                  <div className="px-5 pb-5 text-gray-600 text-sm leading-relaxed">
                    {faq.a}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 reveal">Not Sure Which Service You Need?</h2>
            <p className="text-blue-100 text-lg max-w-2xl mx-auto mb-8 reveal stagger-1">
              Schedule a free 30-minute consultation. We'll analyze your current situation and recommend the best strategy.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-10 py-4 bg-white text-blue-700 font-bold rounded-xl hover:bg-blue-50 shadow-xl transition-all reveal stagger-2"
            >
              Book a Free Consultation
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