"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";
import logo from "../logo.jpeg";

const blogs = [
  [
    "Oracle ERP",
    "From Legacy to Oracle EBS: How to Modernize Without Disrupting Operations",
    "June 2, 2025",
  ],
  [
    "ERP Consulting",
    "ERP Consulting with Process Point Technologies: Your Path to Operational Excellence",
    "June 6, 2025",
  ],
  [
    "Oracle ERP",
    "Oracle Cloud ERP vs. Oracle EBS: What's Best for Your Business in 2025?",
    "June 9, 2025",
  ],
  [
    "Oracle ERP",
    "Top 5 Challenges in Migrating On-Premises ERPs to Oracle Cloud ERP",
    "June 13, 2025",
  ],
  [
    "Microsoft Dynamics",
    "Migrating to Microsoft Dynamics 365: What You Need to Know",
    "June 16, 2025",
  ],
  [
    "Microsoft Dynamics",
    "Why Businesses Are Moving from Microsoft NAV/AX to Dynamics 365",
    "June 20, 2025",
  ],
  [
    "SAP",
    "A Beginner's Guide to SAP Modules: MM, SD, FICO, HR, and More",
    "June 27, 2025",
  ],
  [
    "SAP",
    "SAP ECC vs. S/4HANA: What's the Real Difference?",
    "July 3, 2025",
  ],
  [
    "Application Testing",
    "Testing Automation Using Oracle Application Testing Suite (OATS)",
    "August 1, 2025",
  ],
];

const filters = [
  "All Blogs",
  "Oracle ERP",
  "Oracle HCM",
  "Application Testing",
  "Microsoft Dynamics",
  "SAP",
  "General",
];

export default function BlogsPage() {
  const [activeFilter, setActiveFilter] = useState("All Blogs");

  const filteredBlogs = blogs.filter(([category]) => {
    if (activeFilter === "All Blogs") {
      return true;
    }

    if (activeFilter === "General") {
      return category === "ERP Consulting";
    }

    return category === activeFilter;
  });

  return (
    <main className="min-h-screen bg-[#f7fbff] text-[#0a2540]">

     <header className="sticky top-0 z-50 border-b border-blue-100 bg-white/95 backdrop-blur-xl">
  <div className="mx-auto flex h-24 max-w-7xl items-center justify-between px-5 lg:px-8">

    {/* LOGO */}
    <a
      href="/"
      className="flex items-center gap-4"
      aria-label="Process Point Technologies Home"
    >
      <Image
        src={logo}
        alt="Process Point Technologies"
        priority
        className="h-14 w-14 rounded-xl object-contain"
      />

      <span className="text-lg font-bold text-[#003b7a] sm:text-xl">
        Process Point Technologies
      </span>
    </a>

    {/* NAVIGATION */}
    <nav className="hidden items-center gap-7 lg:flex">

      {/* COMPETENCIES */}
      <div className="group relative">
        <button
          type="button"
          className="flex items-center gap-1 text-sm font-bold text-[#003b7a] hover:text-[#005eb8]"
        >
          Competencies
          <span className="text-xs">▾</span>
        </button>

        <div className="invisible absolute left-0 top-full z-50 mt-3 w-56 rounded-2xl border border-blue-100 bg-white p-2 opacity-0 shadow-xl transition-all duration-200 group-hover:visible group-hover:opacity-100">
          <a
            href="/oracle"
            className="block rounded-xl px-4 py-3 text-sm font-semibold text-[#003b7a] hover:bg-[#f0f8ff] hover:text-[#005eb8]"
          >
            Oracle
          </a>

          <a
            href="/microsoft-dynamics"
            className="block rounded-xl px-4 py-3 text-sm font-semibold text-[#003b7a] hover:bg-[#f0f8ff] hover:text-[#005eb8]"
          >
            Microsoft Dynamics
          </a>

          <a
            href="/sap"
            className="block rounded-xl px-4 py-3 text-sm font-semibold text-[#003b7a] hover:bg-[#f0f8ff] hover:text-[#005eb8]"
          >
            SAP
          </a>
        </div>
      </div>

      {/* SOLUTIONS */}
      <div className="group relative">
        <button
          type="button"
          className="flex items-center gap-1 text-sm font-bold text-[#003b7a] hover:text-[#005eb8]"
        >
          Solutions
          <span className="text-xs">▾</span>
        </button>

        <div className="invisible absolute left-0 top-full z-50 mt-3 w-64 rounded-2xl border border-blue-100 bg-white p-2 opacity-0 shadow-xl transition-all duration-200 group-hover:visible group-hover:opacity-100">
          <a
            href="/artemis-methodology"
            className="block rounded-xl px-4 py-3 text-sm font-semibold text-[#003b7a] hover:bg-[#f0f8ff] hover:text-[#005eb8]"
          >
            Artemis Methodology
          </a>

          <a
            href="/testing-automation"
            className="block rounded-xl px-4 py-3 text-sm font-semibold text-[#003b7a] hover:bg-[#f0f8ff] hover:text-[#005eb8]"
          >
            ERP Testing Automation
          </a>
        </div>
      </div>

      {/* RESOURCES */}
      <div className="group relative">
        <button
          type="button"
          className="flex items-center gap-1 text-sm font-bold text-[#003b7a] hover:text-[#005eb8]"
        >
          Resources
          <span className="text-xs">▾</span>
        </button>

        <div className="invisible absolute left-0 top-full z-50 mt-3 w-56 rounded-2xl border border-blue-100 bg-white p-2 opacity-0 shadow-xl transition-all duration-200 group-hover:visible group-hover:opacity-100">
          <a
            href="/blogs"
            className="block rounded-xl px-4 py-3 text-sm font-semibold text-[#003b7a] hover:bg-[#f0f8ff] hover:text-[#005eb8]"
          >
            Blogs
          </a>

          <a
            href="/events"
            className="block rounded-xl px-4 py-3 text-sm font-semibold text-[#003b7a] hover:bg-[#f0f8ff] hover:text-[#005eb8]"
          >
            Events
          </a>

          <a
            href="/case-studies"
            className="block rounded-xl px-4 py-3 text-sm font-semibold text-[#003b7a] hover:bg-[#f0f8ff] hover:text-[#005eb8]"
          >
            Case Studies
          </a>
        </div>
      </div>

      {/* COMPANY */}
      <div className="group relative">
        <button
          type="button"
          className="flex items-center gap-1 text-sm font-bold text-[#003b7a] hover:text-[#005eb8]"
        >
          Company
          <span className="text-xs">▾</span>
        </button>

        <div className="invisible absolute right-0 top-full z-50 mt-3 w-48 rounded-2xl border border-blue-100 bg-white p-2 opacity-0 shadow-xl transition-all duration-200 group-hover:visible group-hover:opacity-100">
          <a
            href="/about"
            className="block rounded-xl px-4 py-3 text-sm font-semibold text-[#003b7a] hover:bg-[#f0f8ff] hover:text-[#005eb8]"
          >
            About Us
          </a>

          <a
            href="/contact"
            className="block rounded-xl px-4 py-3 text-sm font-semibold text-[#003b7a] hover:bg-[#f0f8ff] hover:text-[#005eb8]"
          >
            Contact Us
          </a>
        </div>
      </div>

    </nav>

    {/* BACK TO HOME */}
    <a
      href="/"
      className="rounded-full bg-[#005eb8] px-7 py-4 text-sm font-bold text-white transition duration-300 hover:bg-[#003b7a]"
    >
      Back to Home
    </a>

  </div>
</header>

      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-[#003b7a] px-5 py-28 lg:px-8">
        <div className="absolute -left-20 top-0 h-96 w-96 rounded-full bg-[#00a4df]/35 blur-3xl" />

        <div className="relative mx-auto max-w-5xl text-center">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-cyan-200">
            Insights & Resources
          </p>

          <h1 className="mt-6 text-5xl font-bold text-white md:text-6xl">
            ERP knowledge for
            <span className="block text-cyan-200">
              better decisions.
            </span>
          </h1>

          <p className="mt-7 text-lg leading-8 text-blue-100">
            Resources covering Oracle ERP, SAP, Microsoft Dynamics,
            application testing, and enterprise transformation.
          </p>
        </div>
      </section>

      {/* BLOGS */}
      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">

        {/* FILTER BUTTONS */}
        <div className="mb-10 flex flex-wrap gap-3">
          {filters.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setActiveFilter(item)}
              className={`rounded-full px-5 py-2.5 text-sm font-bold transition ${
                activeFilter === item
                  ? "bg-[#005eb8] text-white"
                  : "border border-blue-100 bg-white text-[#003b7a] hover:border-[#005eb8] hover:text-[#005eb8]"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {/* BLOG CARDS */}
        {filteredBlogs.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredBlogs.map(([category, title, date], index) => (
              <motion.article
                key={title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.06 }}
                whileHover={{ y: -7 }}
                className="flex min-h-72 flex-col rounded-3xl bg-white p-7 shadow-sm transition hover:shadow-xl hover:shadow-blue-100"
              >
                <p className="text-xs font-black uppercase tracking-[0.16em] text-[#005eb8]">
                  {category}
                </p>

                <h2 className="mt-5 text-2xl font-bold leading-tight text-[#003b7a]">
                  {title}
                </h2>

                <p className="mt-auto pt-8 text-sm font-semibold text-slate-500">
                  {date}
                </p>

                <a
                  href="/#contact"
                  className="mt-4 font-bold text-[#005eb8] transition hover:text-[#003b7a]"
                >
                  Read Article
                </a>
              </motion.article>
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-blue-100 bg-white px-8 py-16 text-center shadow-sm">
            <h2 className="text-2xl font-bold text-[#003b7a]">
              No articles available
            </h2>

            <p className="mt-3 text-slate-600">
              There are currently no articles in the{" "}
              <span className="font-semibold">{activeFilter}</span> category.
            </p>
          </div>
        )}
      </section>
    </main>
  );
}