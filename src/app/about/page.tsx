"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import logo from "../logo.jpeg";

const strengths = [
  ["Leading ERP Systems", "Microsoft Dynamics, SAP, and Oracle ERP."],
  ["ERP Accelerators", "Faster implementation and optimized system transitions."],
  [
    "Automation Testing",
    "Accuracy, reliability, and performance across ERP applications.",
  ],
  [
    "Industry Recognition",
    "Recognized by CIO Review as a top 100 Oracle ERP provider.",
  ],
];

export default function AboutPage() {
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

        <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.1fr_.9fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="text-xs font-black uppercase tracking-[0.2em] text-cyan-200">
              About Us
            </p>

            <h1 className="mt-6 text-5xl font-bold leading-tight text-white md:text-6xl">
              ERP expertise that
              <span className="block text-cyan-200">
                moves business forward.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-blue-100">
              Process Point Technologies is a reliable ERP consulting firm
              specializing in Microsoft Dynamics, SAP, and Oracle ERP. With 13
              years of expertise, we have delivered global ERP implementations
              across 40+ countries.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            className="grid grid-cols-2 gap-3 rounded-[2rem] border border-white/20 bg-white/10 p-7 shadow-2xl backdrop-blur"
          >
            {[
              ["13+", "Years Experience"],
              ["40+", "Countries"],
              ["Global", "ERP Projects"],
              ["3", "ERP Platforms"],
            ].map(([number, label]) => (
              <div key={label} className="rounded-2xl bg-white p-5">
                <p className="text-3xl font-black text-[#005eb8]">
                  {number}
                </p>

                <p className="mt-2 text-sm font-semibold text-slate-500">
                  {label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* WHAT WE DELIVER */}
      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <p className="text-xs font-black uppercase tracking-[0.2em] text-[#005eb8]">
          What We Deliver
        </p>

        <h2 className="mt-4 text-4xl font-bold text-[#003b7a]">
          Where ERP strategy meets business value.
        </h2>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {strengths.map(([title, text], index) => (
            <motion.article
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              whileHover={{ y: -7 }}
              className="rounded-3xl border border-blue-100 bg-white p-7 shadow-sm transition hover:shadow-xl"
            >
              <p className="text-sm font-black text-[#00a4df]">
                0{index + 1}
              </p>

              <h3 className="mt-7 text-xl font-bold text-[#003b7a]">
                {title}
              </h3>

              <p className="mt-4 leading-7 text-slate-600">
                {text}
              </p>
            </motion.article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#eaf6ff] px-5 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-[2.5rem] bg-[#003b7a] px-8 py-16 text-center text-white">
          <h2 className="text-4xl font-bold">
            Let’s transform your ERP journey.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-blue-100">
            Speak with Process Point Technologies about your implementation,
            optimization, testing, or support needs.
          </p>

          <a
            href="/#contact"
            className="mt-8 inline-block rounded-full bg-white px-7 py-4 font-bold text-[#005eb8]"
          >
            Contact Our Team
          </a>
        </div>
      </section>
    </main>
  );
}