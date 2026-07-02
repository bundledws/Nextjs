"use client";
import { useEffect } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const posts = [
  {
    title: "The Complete Guide to SEO in 2025: What's Changed and What Works Now",
    excerpt: "SEO evolves fast. From AI-driven search to Core Web Vitals, here's everything you need to know to rank in 2025.",
    category: "SEO Strategy",
    author: "Alex Thompson",
    date: "Jan 15, 2025",
    readTime: "12 min read",
    image: "guide",
  },
  {
    title: "How to Conduct a Technical SEO Audit: Step-by-Step Checklist",
    excerpt: "A comprehensive technical SEO audit can uncover hidden issues costing you rankings. Follow this 25-point checklist.",
    category: "Technical SEO",
    author: "Sarah Chen",
    date: "Jan 10, 2025",
    readTime: "15 min read",
    image: "audit",
  },
  {
    title: "Content Clustering: The Modern Approach to SEO Content Strategy",
    excerpt: "Stop writing isolated blog posts. Learn how content clustering can boost your topical authority and rankings.",
    category: "Content Marketing",
    author: "David Kim",
    date: "Jan 5, 2025",
    readTime: "10 min read",
    image: "content",
  },
  {
    title: "Google's AI Overviews: What SEOs Need to Know in 2025",
    excerpt: "Google's AI-powered search results are changing the game. Here's how to optimize for AI Overviews and maintain visibility.",
    category: "Industry Updates",
    author: "Maria Garcia",
    date: "Dec 28, 2024",
    readTime: "8 min read",
    image: "ai",
  },
  {
    title: "Local SEO in 2025: The Ultimate Guide for Multi-Location Businesses",
    excerpt: "Dominate local search with our proven strategies for multi-location businesses. From GBP optimization to local citations.",
    category: "Local SEO",
    author: "James Wilson",
    date: "Dec 20, 2024",
    readTime: "14 min read",
    image: "local",
  },
  {
    title: "Link Building in the AI Era: Quality Over Quantity",
    excerpt: "The old tactics don't work anymore. Learn modern, white-hat link building strategies that actually move the needle.",
    category: "Link Building",
    author: "Priya Patel",
    date: "Dec 15, 2024",
    readTime: "11 min read",
    image: "links",
  },
  {
    title: "Core Web Vitals Optimization: A Technical Deep Dive",
    excerpt: "LCP, FID, CLS—demystify Core Web Vitals and learn exactly how to optimize each metric for better rankings.",
    category: "Technical SEO",
    author: "Sarah Chen",
    date: "Dec 8, 2024",
    readTime: "18 min read",
    image: "speed",
  },
  {
    title: "The SEO ROI Calculator: How to Measure and Prove SEO Value",
    excerpt: "Convincing stakeholders of SEO's value? Here's a framework for calculating and communicating SEO ROI with confidence.",
    category: "SEO Strategy",
    author: "Alex Thompson",
    date: "Dec 1, 2024",
    readTime: "9 min read",
    image: "roi",
  },
  {
    title: "E-Commerce SEO: 15 Strategies to Boost Product Page Rankings",
    excerpt: "Drive more organic traffic to your product pages with these proven e-commerce SEO strategies that actually work.",
    category: "E-Commerce",
    author: "Maria Garcia",
    date: "Nov 25, 2024",
    readTime: "13 min read",
    image: "ecommerce",
  },
];

const categories = [
  "All",
  "SEO Strategy",
  "Technical SEO",
  "Content Marketing",
  "Local SEO",
  "Link Building",
  "E-Commerce",
  "Industry Updates",
];

const popularPosts = [
  { title: "SEO in 2025: Complete Guide", reads: "45K+" },
  { title: "Technical SEO Audit Checklist", reads: "32K+" },
  { title: "Content Clustering Strategy", reads: "28K+" },
  { title: "AI Overviews Guide", reads: "25K+" },
];

export default function Blog() {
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
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">Blog</span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mt-3 mb-6">
              SEO Insights & Strategies
            </h1>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">
              Actionable SEO advice, industry analysis, and proven strategies from our team of experienced SEO professionals.
            </p>
          </div>
        </section>

        {/* Categories */}
        <section className="py-8 bg-white border-b border-gray-100 sticky top-20 z-30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
              {categories.map((cat) => (
                <button
                  key={cat}
                  className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                    cat === "All"
                      ? "bg-blue-600 text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Post */}
        <section className="py-12 lg:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl overflow-hidden shadow-2xl reveal">
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <span className="inline-block px-3 py-1 bg-white/20 text-white text-xs font-semibold rounded-full mb-4 w-fit">
                  Featured Post
                </span>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4">
                  The Complete Guide to SEO in 2025
                </h2>
                <p className="text-blue-100 mb-6 leading-relaxed">
                  From Google's AI-powered search to the latest Core Web Vitals requirements—everything you need to know to build a winning SEO strategy this year.
                </p>
                <div className="flex items-center gap-4 text-sm text-blue-200 mb-6">
                  <span>By Alex Thompson</span>
                  <span>•</span>
                  <span>Jan 15, 2025</span>
                  <span>•</span>
                  <span>12 min read</span>
                </div>
                <Link
                  href="#"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-white text-blue-700 font-semibold rounded-xl hover:bg-blue-50 transition-all w-fit"
                >
                  Read Article
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
              <div className="hidden lg:flex items-center justify-center p-12">
                <div className="w-64 h-64 bg-white/10 rounded-full flex items-center justify-center">
                  <svg className="w-32 h-32 text-white/30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Blog Grid */}
        <section className="py-12 lg:py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Main Posts */}
              <div className="lg:col-span-2 space-y-8">
                {posts.slice(1).map((post, i) => (
                  <div key={post.title} className={`bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow reveal stagger-${(i % 3) + 1}`}>
                    <div className="p-6 lg:p-8">
                      <div className="flex items-center gap-3 text-xs text-gray-400 mb-3">
                        <span className="px-2 py-1 bg-blue-50 text-blue-600 rounded-full font-medium">
                          {post.category}
                        </span>
                        <span>{post.date}</span>
                        <span>•</span>
                        <span>{post.readTime}</span>
                      </div>
                      <h3 className="text-xl font-bold mb-2 hover:text-blue-600 transition-colors">
                        <Link href="#">{post.title}</Link>
                      </h3>
                      <p className="text-gray-500 text-sm leading-relaxed mb-4">
                        {post.excerpt}
                      </p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                          <div className="w-7 h-7 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                            {post.author.split(" ").map(n => n[0]).join("")}
                          </div>
                          <span>{post.author}</span>
                        </div>
                        <Link href="#" className="text-blue-600 text-sm font-medium hover:text-blue-800 transition-colors">
                          Read More →
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Sidebar */}
              <div className="space-y-8">
                {/* Search */}
                <div className="bg-white rounded-2xl p-6 shadow-lg">
                  <h3 className="font-bold mb-4">Search Articles</h3>
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Search..."
                      className="w-full px-4 py-3 bg-gray-50 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                    />
                    <svg className="absolute right-3 top-3.5 w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                </div>

                {/* Popular Posts */}
                <div className="bg-white rounded-2xl p-6 shadow-lg">
                  <h3 className="font-bold mb-4">Popular Posts</h3>
                  <div className="space-y-4">
                    {popularPosts.map((p) => (
                      <div key={p.title} className="flex items-center justify-between">
                        <Link href="#" className="text-sm text-gray-700 hover:text-blue-600 transition-colors">
                          {p.title}
                        </Link>
                        <span className="text-xs text-gray-400">{p.reads} reads</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Newsletter */}
                <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-6 shadow-lg text-white">
                  <h3 className="font-bold mb-2">Get SEO Tips Weekly</h3>
                  <p className="text-blue-100 text-sm mb-4">
                    Join 10,000+ subscribers getting our best SEO strategies.
                  </p>
                  <input
                    type="email"
                    placeholder="Your email"
                    className="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white placeholder-blue-200 text-sm mb-3 focus:outline-none focus:ring-2 focus:ring-white/50"
                  />
                  <button className="w-full py-2.5 bg-white text-blue-700 font-semibold rounded-xl hover:bg-blue-50 transition-all text-sm">
                    Subscribe
                  </button>
                </div>

                {/* Categories */}
                <div className="bg-white rounded-2xl p-6 shadow-lg">
                  <h3 className="font-bold mb-4">Categories</h3>
                  <div className="space-y-2">
                    {categories.slice(1).map((cat) => (
                      <div key={cat} className="flex items-center justify-between text-sm">
                        <Link href="#" className="text-gray-600 hover:text-blue-600 transition-colors">
                          {cat}
                        </Link>
                        <span className="text-gray-400 text-xs">12</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pagination */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-center gap-2">
              {[1, 2, 3, "...", 8].map((page, i) => (
                <button
                  key={i}
                  className={`w-10 h-10 rounded-xl text-sm font-medium transition-all ${
                    page === 1
                      ? "bg-blue-600 text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {page}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 reveal">Want SEO Tips Straight to Your Inbox?</h2>
            <p className="text-blue-100 text-lg max-w-2xl mx-auto mb-8 reveal stagger-1">
              Subscribe to our newsletter and get actionable SEO insights every week.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto reveal stagger-2">
              <input type="email" placeholder="Enter your email" className="flex-1 px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-white/50" />
              <button className="px-6 py-3 bg-white text-blue-700 font-semibold rounded-xl hover:bg-blue-50 transition-all whitespace-nowrap">
                Subscribe
              </button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}