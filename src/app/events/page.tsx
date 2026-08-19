"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  CalendarDays,
  MapPin,
  ArrowRight,
  Globe2,
  CheckCircle2,
} from "lucide-react";

import logo from "../logo.jpeg";

const highlights = [
  "Keynotes from Oracle executives and industry leaders",
  "Education sessions covering AI, ERP, OCI, databases and applications",
  "Partner experiences and networking opportunities",
  "Hands-on learning, training and certification opportunities",
];

const benefits = [
  "Stay current with the latest AI, ERP and cloud technologies",
  "Build practical knowledge through hands-on learning",
  "Connect with Oracle experts, partners and industry peers",
  "Discover strategies to improve productivity and reduce costs",
  "Explore approaches for finance, supply chain and human resources",
];

export default function EventsPage() {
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

      {/* =====================================================
          HERO
      ====================================================== */}
      <section className="relative isolate overflow-hidden bg-[#003b7a] px-5 py-24 lg:px-8 lg:py-32">

        {/* Background glow */}
        <div className="absolute -right-32 -top-32 h-[500px] w-[500px] rounded-full bg-[#00a4df]/25 blur-3xl" />

        <div className="absolute -bottom-40 -left-32 h-[450px] w-[450px] rounded-full bg-[#005eb8]/40 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-5xl"
          >

            {/* Label */}
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur">
              <Globe2 className="h-4 w-4 text-cyan-200" />

              <span className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-100">
                PPT Corporation Events
              </span>
            </div>

            {/* Heading */}
            <h1 className="mt-7 text-5xl font-bold leading-tight tracking-tight text-white md:text-6xl lg:text-7xl">
              Oracle AI World
              <span className="block text-cyan-200">
                2025
              </span>
            </h1>

            {/* Description */}
            <p className="mt-7 max-w-3xl text-lg leading-8 text-blue-100 md:text-xl">
              Oracle&apos;s flagship global conference focused on the
              transformative power of artificial intelligence across cloud
              infrastructure, applications, data and ERP.
            </p>

            {/* Event Information */}
            <div className="mt-10 flex flex-wrap gap-4">

              {/* Date */}
              <div className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/10 px-5 py-4 backdrop-blur">

                <CalendarDays className="h-5 w-5 text-cyan-200" />

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-blue-200">
                    Dates
                  </p>

                  <p className="mt-1 font-semibold text-white">
                    October 13–16, 2025
                  </p>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/10 px-5 py-4 backdrop-blur">

                <MapPin className="h-5 w-5 text-cyan-200" />

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-blue-200">
                    Location
                  </p>

                  <p className="mt-1 font-semibold text-white">
                    Las Vegas, Nevada
                  </p>
                </div>
              </div>

            </div>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          EVENT OVERVIEW
      ====================================================== */}
      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">

        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">

          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-xs font-black uppercase tracking-[0.2em] text-[#005eb8]">
              Event Overview
            </p>

            <h2 className="mt-4 text-4xl font-bold leading-tight text-[#003b7a] md:text-5xl">
              Where AI, ERP and enterprise technology come together.
            </h2>
          </motion.div>

          {/* Right */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-lg leading-8 text-slate-600">
              Oracle AI World 2025 brings together technology leaders,
              business professionals, developers, partners and customers to
              explore the latest developments in artificial intelligence,
              cloud applications, ERP and enterprise technology.
            </p>

            <p className="mt-5 text-lg leading-8 text-slate-600">
              The event combines keynote presentations, education sessions,
              networking opportunities, partner experiences and hands-on
              learning.
            </p>
          </motion.div>

        </div>
      </section>

      {/* =====================================================
          HIGHLIGHTS
      ====================================================== */}
      <section className="bg-[#eaf6ff] px-5 py-20 lg:px-8 lg:py-24">

        <div className="mx-auto max-w-7xl">

          <div className="max-w-2xl">

            <p className="text-xs font-black uppercase tracking-[0.2em] text-[#005eb8]">
              Agenda Highlights
            </p>

            <h2 className="mt-4 text-4xl font-bold text-[#003b7a]">
              What to expect
            </h2>

          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2">

            {highlights.map((item, index) => (
              <motion.article
                key={item}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="rounded-3xl border border-blue-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >

                <div className="flex gap-4">

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#003b7a]">
                    <span className="text-sm font-black text-white">
                      0{index + 1}
                    </span>
                  </div>

                  <p className="leading-7 text-slate-600">
                    {item}
                  </p>

                </div>

              </motion.article>
            ))}

          </div>
        </div>
      </section>

      {/* =====================================================
          TRAINING
      ====================================================== */}
      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">

        <div className="rounded-[2.5rem] bg-white p-8 shadow-xl ring-1 ring-blue-100 md:p-12">

          <p className="text-xs font-black uppercase tracking-[0.2em] text-[#005eb8]">
            Training & Certification
          </p>

          <h2 className="mt-4 text-4xl font-bold text-[#003b7a]">
            Learn, train and build new capabilities.
          </h2>

          <div className="mt-10 grid gap-5 md:grid-cols-3">

            {[
              [
                "Oracle University",
                "Digital training access for eligible in-person attendees.",
              ],
              [
                "Learning Subscriptions",
                "Learning opportunities across Oracle Cloud Infrastructure and Oracle Cloud Applications.",
              ],
              [
                "Certification Exams",
                "Eligible attendees can access certification opportunities during the event period.",
              ],
            ].map(([title, text]) => (
              <div
                key={title}
                className="rounded-2xl bg-[#f7fbff] p-6"
              >

                <h3 className="text-xl font-bold text-[#003b7a]">
                  {title}
                </h3>

                <p className="mt-3 leading-7 text-slate-600">
                  {text}
                </p>

              </div>
            ))}

          </div>
        </div>
      </section>

      {/* =====================================================
          BENEFITS
      ====================================================== */}
      <section className="bg-[#003b7a] px-5 py-20 lg:px-8 lg:py-24">

        <div className="mx-auto max-w-7xl">

          <div className="max-w-3xl">

            <p className="text-xs font-black uppercase tracking-[0.2em] text-cyan-200">
              Benefits for Companies
            </p>

            <h2 className="mt-4 text-4xl font-bold text-white md:text-5xl">
              Turn event insights into business value.
            </h2>

          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-2">

            {benefits.map((benefit) => (
              <div
                key={benefit}
                className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/10 p-5"
              >

                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-cyan-200" />

                <p className="leading-7 text-blue-100">
                  {benefit}
                </p>

              </div>
            ))}

          </div>
        </div>
      </section>

      {/* =====================================================
          CTA
      ====================================================== */}
      <section className="px-5 py-20 lg:px-8 lg:py-24">

        <div className="mx-auto max-w-7xl rounded-[2.5rem] bg-[#eaf6ff] px-8 py-16 text-center md:px-16">

          <p className="text-xs font-black uppercase tracking-[0.2em] text-[#005eb8]">
            PPT Corporation
          </p>

          <h2 className="mx-auto mt-4 max-w-3xl text-4xl font-bold text-[#003b7a] md:text-5xl">
            Explore what&apos;s next in enterprise technology.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-600">
            Learn more about our ERP competencies, methodologies and
            application testing capabilities.
          </p>

          <a
            href="/contact"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#005eb8] px-7 py-4 font-bold text-white transition hover:bg-[#003b7a]"
          >
            Talk to an Expert

            <ArrowRight className="h-5 w-5" />
          </a>

        </div>
      </section>

    </main>
  );
}