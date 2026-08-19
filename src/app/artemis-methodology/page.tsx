"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import logo from "../logo.jpeg";

const steps = [
  ["ATLAS", "Business architecture and requirements"],
  ["RADAR", "Risk assessment and discovery"],
  ["TRANSIT", "Data migration and transformation"],
  ["EXAMINER", "Test management and automation"],
  ["MENTOR", "Training and enablement"],
  ["ILLUSTRATOR", "Process documentation and visualization"],
  ["SYNAPSE", "Integration and system connectivity"],
];

export default function ArtemisPage() {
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
        <div className="absolute -left-24 top-0 h-96 w-96 rounded-full bg-[#00a4df]/35 blur-3xl" />
        <div className="relative mx-auto max-w-7xl text-center">
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="text-xs font-black uppercase tracking-[0.2em] text-cyan-200">
            ARTEMIS Methodology
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="mx-auto mt-6 max-w-4xl text-5xl font-bold leading-tight text-white md:text-6xl">
            Faster, better, more affordable
            <span className="block text-cyan-200">ERP implementation.</span>
          </motion.h1>
          <p className="mx-auto mt-7 max-w-3xl text-lg leading-8 text-blue-100">
            Our seven-tool methodology reduces consultant reliance by 70–95%, delivers projects 30–40% faster, and helps lower delivery costs by 40–50%.
          </p>
          <a href="/#contact" className="mt-9 inline-block rounded-full bg-white px-7 py-4 font-bold text-[#005eb8]">
            Request Consultation
          </a>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <p className="text-xs font-black uppercase tracking-[0.2em] text-[#005eb8]">How We Work</p>
        <h2 className="mt-4 text-4xl font-bold text-[#003b7a]">A seven-tool strategy to reduce consultant reliance.</h2>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {steps.map(([name, text], index) => (
            <motion.article
              key={name}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.07 }}
              whileHover={{ y: -7 }}
              className="rounded-3xl bg-gradient-to-br from-[#003b7a] via-[#005eb8] to-[#0079d1] p-7 text-white shadow-xl shadow-blue-100"
            >
              <p className="text-sm font-black text-cyan-200">0{index + 1}</p>
              <h3 className="mt-7 text-2xl font-bold">{name}</h3>
              <p className="mt-3 leading-7 text-blue-100">{text}</p>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="bg-[#eaf6ff] px-5 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-[#005eb8]">Traditional Approach vs ARTEMIS</p>
          <h2 className="mt-4 text-4xl font-bold text-[#003b7a]">How our methodology reduces risk and cost.</h2>

          <div className="mt-12 overflow-hidden rounded-3xl bg-white shadow-sm">
            <div className="grid grid-cols-3 bg-[#003b7a] p-5 font-bold text-white">
              <p>Metric</p><p>Traditional Approach</p><p>ARTEMIS Methodology</p>
            </div>
            {[
              ["Timeline", "20 months from requirements to go-live", "12–14 months with seven integrated tools"],
              ["Cost", "$2.2M consulting, high variability", "40–50% cost reduction"],
              ["Test Coverage", "40% coverage and production defects", "95% auto-generated coverage"],
              ["Training", "$700K classroom-based training", "$50K self-paced online training"],
              ["Vendor Selection", "16 weeks, subjective scoring", "2 weeks, quantified fit scores"],
              ["Knowledge", "Consultant-dependent", "Database-driven and persistent"],
            ].map((row) => (
              <div key={row[0]} className="grid grid-cols-3 border-t border-blue-100 p-5 text-sm leading-6 text-slate-600">
                <p className="font-bold text-[#003b7a]">{row[0]}</p>
                <p>{row[1]}</p>
                <p className="font-semibold text-[#005eb8]">{row[2]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <p className="text-xs font-black uppercase tracking-[0.2em] text-[#005eb8]">Competitive Advantages</p>
        <h2 className="mt-4 text-4xl font-bold text-[#003b7a]">Designed for stronger ERP decisions.</h2>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {[
            ["70,902 Pre-Built ERP Capabilities", "A comprehensive capability hierarchy across Finance, Supply Chain, HR, Manufacturing, BI, CRM, and Asset Management."],
            ["Data-Driven Vendor Fit Scoring", "Compare Oracle, SAP, and Microsoft against your specific requirements with TCO and ROI analysis."],
            ["Comprehensive Test Suites", "Generate thousands of vendor-specific test cases quickly to improve coverage before go-live."],
            ["Persistent Knowledge Assets", "Integrated tools retain business knowledge and reduce dependency on external consultants."],
          ].map(([title, text]) => (
            <article key={title} className="rounded-3xl border border-blue-100 bg-white p-8 shadow-sm">
              <h3 className="text-2xl font-bold text-[#003b7a]">{title}</h3>
              <p className="mt-4 leading-7 text-slate-600">{text}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}