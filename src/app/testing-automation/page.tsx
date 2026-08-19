"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import logo from "../logo.jpeg";

const benefits = [
  ["Faster Testing", "Automate repetitive testing tasks and reduce manual effort."],
  ["Improved Accuracy", "Detect defects early and consistently across ERP applications."],
  ["Lower Risk", "Validate upgrades, integrations, patches, and new modules before go-live."],
  ["Cost Efficiency", "Reduce rework, downtime, and the cost of application testing."],
];

export default function TestingAutomationPage() {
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

      <section className="relative isolate overflow-hidden bg-[#003b7a] px-5 py-28 lg:px-8">
        <div className="absolute -left-20 top-0 h-96 w-96 rounded-full bg-[#00a4df]/35 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-cyan-200">ERP Testing Automation</p>
            <h1 className="mt-6 text-5xl font-bold leading-tight text-white md:text-6xl">
              Quality at speed.
              <span className="block text-cyan-200">Confidence at go-live.</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-blue-100">
              Process Point helps organizations automate ERP testing across functional, regression, integration, and performance requirements.
            </p>
            <a href="/#contact" className="mt-9 inline-block rounded-full bg-white px-7 py-4 font-bold text-[#005eb8]">
              Discuss Your Testing Needs
            </a>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} className="rounded-[2rem] border border-white/20 bg-white/10 p-8 shadow-2xl backdrop-blur">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-cyan-200">Testing Coverage</p>
            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {["Functional Testing", "Regression Testing", "Integration Testing", "Performance Testing", "Test Management", "Reporting & KPIs"].map((item) => (
                <div key={item} className="rounded-xl border border-white/15 bg-white/10 p-5 font-bold text-white">{item}</div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <p className="text-xs font-black uppercase tracking-[0.2em] text-[#005eb8]">Automation Approach</p>
        <h2 className="mt-4 text-4xl font-bold text-[#003b7a]">Structured testing from requirements to reporting.</h2>

        <div className="mt-12 grid gap-5 lg:grid-cols-4">
          {[
            ["01", "Understand the process", "Identify critical flows such as Procure-to-Pay, Order-to-Cash, and Financial Close."],
            ["02", "Build reusable tests", "Create automated scripts for business scenarios, integrations, and regression cycles."],
            ["03", "Execute at scale", "Run functional, regression, and performance tests across environments."],
            ["04", "Measure and improve", "Track results, defects, coverage, and KPIs for continuous improvement."],
          ].map(([number, title, text]) => (
            <article key={number} className="rounded-3xl border border-blue-100 bg-white p-7 shadow-sm">
              <p className="font-black text-[#00a4df]">{number}</p>
              <h3 className="mt-7 text-xl font-bold text-[#003b7a]">{title}</h3>
              <p className="mt-4 leading-7 text-slate-600">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#eaf6ff] px-5 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-[#005eb8]">Benefits</p>
          <h2 className="mt-4 text-4xl font-bold text-[#003b7a]">Testing automation that supports business growth.</h2>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {benefits.map(([title, text], index) => (
              <motion.article
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                whileHover={{ y: -7 }}
                className="rounded-3xl bg-white p-7 shadow-sm transition hover:shadow-xl"
              >
                <p className="text-sm font-black text-[#005eb8]">0{index + 1}</p>
                <h3 className="mt-6 text-xl font-bold text-[#003b7a]">{title}</h3>
                <p className="mt-4 leading-7 text-slate-600">{text}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-[2.5rem] bg-[#003b7a] px-8 py-16 text-center text-white">
          <h2 className="text-4xl font-bold">Make ERP testing more reliable.</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-blue-100">
            Contact Process Point Technologies to build a testing strategy that improves quality, speed, and confidence.
          </p>
          <a href="/#contact" className="mt-8 inline-block rounded-full bg-white px-7 py-4 font-bold text-[#005eb8]">
            Talk to an Expert
          </a>
        </div>
      </section>
    </main>
  );
}
