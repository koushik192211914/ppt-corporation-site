"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import logo from "../logo.jpeg";

const studies = [
  {
    platform: "ORACLE ERP",
    title: "Supply Chain Efficiency for a Major Dairy Company",
    challenge: "Legacy systems and Oracle 11i could not support traceability, lot control, FIFO, and high-speed distribution.",
    result: "A multi-phase Oracle EBS roadmap enabled operational agility, process standardization, and reduced implementation risk.",
  },
  {
    platform: "ORACLE EBS",
    title: "Global Expansion for an Online Gaming Company",
    challenge: "Thirty-four disconnected Microsoft Great Plains instances limited reconciliation, reporting, and intercompany integration.",
    result: "A three-phase rollout across 40 countries unified finance and procurement while improving transaction processing.",
  },
  {
    platform: "ORACLE CLOUD",
    title: "Oracle Cloud ERP for a Global Logistics Company",
    challenge: "The organization needed stronger project controls, process documentation, integrations, and accurate migration of three years of data.",
    result: "The team delivered a structured roadmap, standardized finance and procurement, and supported scalable growth.",
  },
  {
    platform: "MICROSOFT DYNAMICS",
    title: "Dynamics 365 Optimization for a Steel Manufacturer",
    challenge: "The customer needed an ERP assessment to evaluate modernization options and resolve operational inefficiencies.",
    result: "A data-driven assessment avoided $10â€“15 million in replacement cost and prioritized targeted optimization.",
  },
  {
    platform: "SAP TESTING",
    title: "ASC 606 Compliance Testing for a Hi-Tech Manufacturer",
    challenge: "Complex revenue recognition testing across 30+ business areas created risk, high cost, and tight deadlines.",
    result: "More than 200 automated scripts supported testing cycles and delivered estimated savings exceeding $2.2 million.",
  },
];

export default function CaseStudiesPage() {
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

      <section className="relative isolate overflow-hidden bg-[#003b7a] px-5 py-28 text-center lg:px-8">
        <div className="absolute -left-20 top-0 h-96 w-96 rounded-full bg-[#00a4df]/35 blur-3xl" />
        <div className="relative mx-auto max-w-4xl">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-cyan-200">Case Studies</p>
          <h1 className="mt-6 text-5xl font-bold leading-tight text-white md:text-6xl">
            Enterprise transformation,
            <span className="block text-cyan-200">with measurable outcomes.</span>
          </h1>
          <p className="mt-7 text-lg leading-8 text-blue-100">
            Explore how Process Point Technologies helps organizations improve ERP delivery, reduce risk, and build long-term operational value.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-2">
          {studies.map((study, index) => (
            <motion.article
              key={study.title}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              whileHover={{ y: -8 }}
              className="overflow-hidden rounded-[2rem] bg-white shadow-sm transition hover:shadow-2xl hover:shadow-blue-100"
            >
              <div className="bg-gradient-to-r from-[#003b7a] to-[#0079d1] p-8 text-white">
                <p className="text-xs font-black tracking-[0.18em] text-cyan-200">{study.platform}</p>
                <h2 className="mt-5 text-3xl font-bold leading-tight">{study.title}</h2>
              </div>

              <div className="grid gap-7 p-8 md:grid-cols-2">
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.16em] text-[#005eb8]">Challenge</p>
                  <p className="mt-3 leading-7 text-slate-600">{study.challenge}</p>
                </div>
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.16em] text-[#005eb8]">Outcome</p>
                  <p className="mt-3 leading-7 text-slate-600">{study.result}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="bg-[#eaf6ff] px-5 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-[2.5rem] bg-[#003b7a] px-8 py-16 text-center text-white">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-cyan-200">Your ERP Journey</p>
          <h2 className="mt-5 text-4xl font-bold">Ready to create your own success story?</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-blue-100">
            Talk with Process Point Technologies about strategy, implementation, optimization, and testing automation.
          </p>
          <a href="/#contact" className="mt-8 inline-block rounded-full bg-white px-7 py-4 font-bold text-[#005eb8]">
            Talk to an Expert
          </a>
        </div>
      </section>
    </main>
  );
}
