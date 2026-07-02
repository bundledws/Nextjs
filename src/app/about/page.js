"use client";
import { useEffect } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const timeline = [
  { year: "2015", title: "Founded", desc: "RankRise was founded with a mission to make data-driven SEO accessible to businesses of all sizes." },
  { year: "2017", title: "50+ Clients", desc: "Reached 50+ active clients and expanded our team to include specialized SEO strategists and content marketers." },
  { year: "2019", title: "Enterprise Division", desc: "Launched our enterprise SEO division, serving Fortune 500 companies with comprehensive SEO programs." },
  { year: "2021", title: "1,000+ Campaigns", desc: "Surpassed 1,000 successful SEO campaigns and were recognized as a Top SEO Agency by Clutch & GoodFirms." },
  { year: "2023", title: "Global Expansion", desc: "Opened offices in London, New York, and Singapore. Expanded services to include international SEO and multi-language campaigns." },
  { year: "2025", title: "Industry Leaders", desc: "Named Top 10 SEO Agency worldwide. 500+ clients served, 10K+ keywords ranked #1, and 340% average traffic increase for clients." },
];

const team = [
  { name: "Alex Thompson", role: "CEO & Founder", bio: "15+ years in digital marketing. Previously led SEO at Google and Shopify." },
  { name: "Maria Garcia", role: "Head of SEO", bio: "Ex-SEMrush strategist. Specializes in technical SEO and enterprise-level campaigns." },
  { name: "David Kim", role: "Content Director", bio: "Former editor at Search Engine Journal. Expert in content strategy at scale." },
  { name: "Sarah Chen", role: "Technical Lead", bio: "Full-stack developer turned SEO. Builds custom SEO tools and automation." },
  { name: "James Wilson", role: "Analytics Director", bio: "Data scientist specializing in SEO analytics and predictive ranking models." },
  { name: "Priya Patel", role: "Client Success", bio: "Ensures every client sees measurable ROI. 99% client retention rate." },
];

const values = [
  {
    title: "Data Over Opinions",
    desc: "Every decision we make is backed by data. We don't guess—we analyze, test, and optimize based on real metrics.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
  {
    title: "Transparency Always",
    desc: "Clients get full access to their campaign data, dashboards, and regular reports. No black boxes, no hidden tactics.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
      </svg>
    ),
  },
  {
    title: "Results First",
    desc: "We're obsessed with ROI. Every strategy, tactic, and optimization is measured against business outcomes—not vanity metrics.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
  },
  {
    title: "Continuous Learning",
    desc: "SEO changes daily. Our team invests heavily in R&D and continuous education to stay ahead of algorithm updates.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
  },
];

export default function About() {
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
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">About Us</span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mt-3 mb-6">
              We're on a Mission to<br />
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Democratize SEO</span>
            </h1>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">
              RankRise was founded on a simple belief: every business deserves access to world-class SEO. We combine cutting-edge technology with human expertise to deliver results that matter.
            </p>
          </div>
        </section>

        {/* Story */}
        <section className="py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div className="reveal">
                <h2 className="text-3xl sm:text-4xl font-bold mb-6">Our Story</h2>
                <div className="space-y-4 text-gray-600 leading-relaxed">
                  <p>
                    RankRise started in 2015 as a two-person consultancy in a small London office. Our founders, Alex Thompson and Maria Garcia, saw that SEO was becoming increasingly complex and data-driven, yet most agencies were still relying on outdated tactics and guesswork.
                  </p>
                  <p>
                    They believed that with the right technology, methodology, and talent, they could build an agency that consistently delivered measurable, transparent results. They were right.
                  </p>
                  <p>
                    Today, RankRise is a global SEO agency with 120+ team members, offices in three countries, and a client roster that includes startups, mid-market companies, and Fortune 500 enterprises. We've helped over 500 businesses transform their online presence and achieve sustainable organic growth.
                  </p>
                </div>
              </div>
              <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl p-8 lg:p-12 shadow-2xl reveal stagger-1">
                <div className="grid grid-cols-2 gap-6 text-center text-white">
                  <div>
                    <div className="text-4xl font-bold">500+</div>
                    <div className="text-blue-100 text-sm mt-1">Clients Served</div>
                  </div>
                  <div>
                    <div className="text-4xl font-bold">120+</div>
                    <div className="text-blue-100 text-sm mt-1">Team Members</div>
                  </div>
                  <div>
                    <div className="text-4xl font-bold">10+</div>
                    <div className="text-blue-100 text-sm mt-1">Years Experience</div>
                  </div>
                  <div>
                    <div className="text-4xl font-bold">99%</div>
                    <div className="text-blue-100 text-sm mt-1">Client Retention</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-20 lg:py-28 bg-gray-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">Our Journey</span>
              <h2 className="text-3xl sm:text-4xl font-bold mt-3">Milestones That Defined Us</h2>
            </div>
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-blue-200 hidden sm:block" />
              <div className="space-y-12">
                {timeline.map((item, i) => (
                  <div key={item.year} className="relative pl-0 sm:pl-20 reveal">
                    <div className="hidden sm:flex absolute left-0 w-16 h-16 bg-blue-600 rounded-full items-center justify-center text-white font-bold text-sm">
                      {item.year}
                    </div>
                    <div className="bg-white rounded-2xl p-6 lg:p-8 shadow-lg border border-gray-100">
                      <div className="sm:hidden inline-block px-3 py-1 bg-blue-600 text-white text-xs font-bold rounded-full mb-3">
                        {item.year}
                      </div>
                      <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                      <p className="text-gray-600">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">Our Values</span>
              <h2 className="text-3xl sm:text-4xl font-bold mt-3">What We Stand For</h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((v, i) => (
                <div key={v.title} className={`text-center reveal stagger-${i + 1}`}>
                  <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    {v.icon}
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{v.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-20 lg:py-28 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">Leadership</span>
              <h2 className="text-3xl sm:text-4xl font-bold mt-3">Meet the Team Behind the Results</h2>
              <p className="text-gray-600 max-w-2xl mx-auto mt-4">
                Our team brings together expertise from Google, SEMrush, Search Engine Journal, and other industry leaders.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {team.map((member, i) => (
                <div key={member.name} className={`bg-white rounded-2xl p-6 shadow-lg border border-gray-100 text-center reveal stagger-${(i % 3) + 1}`}>
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                    {member.name.split(" ").map(n => n[0]).join("")}
                  </div>
                  <h3 className="font-semibold text-lg">{member.name}</h3>
                  <p className="text-blue-600 text-sm font-medium mb-3">{member.role}</p>
                  <p className="text-gray-500 text-sm">{member.bio}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 reveal">Want to Work With Us?</h2>
            <p className="text-blue-100 text-lg max-w-2xl mx-auto mb-8 reveal stagger-1">
              Let's discuss how RankRise can help your business dominate search rankings and drive sustainable growth.
            </p>
            <Link href="/contact" className="inline-flex items-center gap-2 px-10 py-4 bg-white text-blue-700 font-bold rounded-xl hover:bg-blue-50 shadow-xl transition-all reveal stagger-2">
              Get in Touch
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