"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import logo from "../logo.jpeg";

export default function ContactPage() {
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
      <section className="relative isolate overflow-hidden bg-[#003b7a] px-5 py-24 lg:px-8">
        <div className="absolute -left-20 top-0 h-96 w-96 rounded-full bg-[#00a4df]/35 blur-3xl" />

        <div className="absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-cyan-200/10 blur-3xl" />

        <div className="relative mx-auto max-w-4xl text-center">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-cyan-200">
            Contact Us
          </p>

          <h1 className="mt-6 text-5xl font-bold text-white md:text-6xl">
            Let&apos;s discuss your
            <span className="block text-cyan-200">
              ERP transformation.
            </span>
          </h1>

          <p className="mt-7 text-lg leading-8 text-blue-100">
            We are here to assist you with your digital transformation needs.
          </p>
        </div>
      </section>

      {/* CONTACT INTRODUCTION */}
      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="max-w-4xl">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-[#005eb8]">
            Contact Us
          </p>

          <h2 className="mt-4 text-4xl font-bold text-[#003b7a] md:text-5xl">
            Let&apos;s connect and explore how we can help.
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            Whether you&apos;re looking for expert ERP consulting, an assessment
            of your current setup, support with implementation, or reliable
            ongoing services — our team is here to help. Let&apos;s connect and
            explore how we can support your business success.
          </p>
        </div>
      </section>

      {/* GLOBAL OFFICES */}
      <section className="bg-white px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">

          <p className="text-xs font-black uppercase tracking-[0.2em] text-[#005eb8]">
            Global Presence
          </p>

          <h2 className="mt-4 text-4xl font-bold text-[#003b7a] md:text-5xl">
            We have global offices in the USA and India.
          </h2>

          <div className="mt-12 grid gap-8 lg:grid-cols-2">

            {/* USA */}
            <div className="overflow-hidden rounded-3xl border border-blue-100 bg-[#f7fbff] shadow-sm">

              <div className="p-8">
                <p className="text-xs font-black uppercase tracking-[0.18em] text-[#005eb8]">
                  USA
                </p>

                <h3 className="mt-4 text-2xl font-bold text-[#003b7a]">
                  United States
                </h3>

                <p className="mt-4 text-lg leading-8 text-slate-600">
                  4320 Winfield Road
                  <br />
                  Canterra Development, Suite 200
                  <br />
                  Warrenville, IL 60555, USA
                </p>
              </div>

              <div className="h-72 w-full">
                <iframe
                  title="Process Point Technologies USA Office"
                  src="https://www.google.com/maps?q=4320%20Winfield%20Road%20Warrenville%20IL%2060555%20USA&output=embed"
                  className="h-full w-full border-0"
                  loading="lazy"
                />
              </div>
            </div>

            {/* INDIA */}
            <div className="overflow-hidden rounded-3xl border border-blue-100 bg-[#f7fbff] shadow-sm">

              <div className="p-8">
                <p className="text-xs font-black uppercase tracking-[0.18em] text-[#005eb8]">
                  India
                </p>

                <h3 className="mt-4 text-2xl font-bold text-[#003b7a]">
                  India
                </h3>

                <p className="mt-4 text-lg leading-8 text-slate-600">
                  Serenity Square 3rd floor
                  <br />
                  Mindspace Hitech City
                  <br />
                  Hyderabad, Telangana 500081
                </p>
              </div>

              <div className="h-72 w-full">
                <iframe
                  title="Process Point Technologies India Office"
                  src="https://www.google.com/maps?q=Serenity%20Square%20Mindspace%20Hitech%20City%20Hyderabad%20Telangana%20500081&output=embed"
                  className="h-full w-full border-0"
                  loading="lazy"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CONTACT DETAILS + FORM */}
      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-24 lg:grid-cols-[.8fr_1.2fr] lg:px-8">

        {/* LEFT SIDE */}
        <div className="space-y-6">

          {/* CALL */}
          <div className="rounded-3xl bg-white p-8 shadow-sm">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-[#005eb8]">
              Call Us
            </p>

            <a
              href="tel:+16308165320"
              className="mt-4 block text-2xl font-bold text-[#003b7a]"
            >
              +1 630 816 5320
            </a>
          </div>

          {/* EMAIL */}
          <div className="rounded-3xl bg-white p-8 shadow-sm">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-[#005eb8]">
              Email Us
            </p>

            <a
              href="mailto:sales@pptcorporation.com"
              className="mt-4 block break-all text-xl font-bold text-[#003b7a]"
            >
              sales@pptcorporation.com
            </a>
          </div>

          {/* VISIT */}
          <div className="rounded-3xl bg-white p-8 shadow-sm">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-[#005eb8]">
              Visit Us
            </p>

            <p className="mt-4 text-lg leading-8 text-slate-600">
              4320 Winfield Road
              <br />
              Canterra Development, Suite 200
              <br />
              Warrenville, IL 60555, USA
            </p>
          </div>

          {/* EXPERTISE */}
          <div className="rounded-3xl bg-gradient-to-br from-[#003b7a] to-[#0079d1] p-8 text-white shadow-xl">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-cyan-200">
              Our Expertise
            </p>

            <p className="mt-4 text-lg leading-8 text-blue-100">
              Oracle ERP, Microsoft Dynamics, SAP, ERP accelerators, and
              application testing automation.
            </p>
          </div>

        </div>

        {/* FORM */}
        <motion.form
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-[2rem] bg-white p-8 shadow-xl shadow-blue-100 md:p-10"
        >
          <p className="text-xs font-black uppercase tracking-[0.2em] text-[#005eb8]">
            Request a Consultation
          </p>

          <h2 className="mt-4 text-3xl font-bold text-[#003b7a]">
            Tell us how we can help.
          </h2>

          <div className="mt-8 grid gap-5 md:grid-cols-2">

            <label className="text-sm font-bold text-slate-600">
              First Name

              <input
                type="text"
                className="mt-2 w-full rounded-xl border border-blue-100 px-4 py-3 outline-none transition focus:border-[#005eb8]"
              />
            </label>

            <label className="text-sm font-bold text-slate-600">
              Last Name

              <input
                type="text"
                className="mt-2 w-full rounded-xl border border-blue-100 px-4 py-3 outline-none transition focus:border-[#005eb8]"
              />
            </label>

            <label className="text-sm font-bold text-slate-600">
              Work Email

              <input
                type="email"
                className="mt-2 w-full rounded-xl border border-blue-100 px-4 py-3 outline-none transition focus:border-[#005eb8]"
              />
            </label>

            <label className="text-sm font-bold text-slate-600">
              Phone Number

              <input
                type="tel"
                className="mt-2 w-full rounded-xl border border-blue-100 px-4 py-3 outline-none transition focus:border-[#005eb8]"
              />
            </label>

          </div>

          <label className="mt-5 block text-sm font-bold text-slate-600">
            How can we help?

            <textarea
              rows={5}
              className="mt-2 w-full rounded-xl border border-blue-100 px-4 py-3 outline-none transition focus:border-[#005eb8]"
            />
          </label>

          <button
            type="button"
            className="mt-7 rounded-full bg-[#005eb8] px-7 py-4 font-bold text-white transition hover:-translate-y-1 hover:bg-[#003b7a]"
          >
            Send Request
          </button>

          <p className="mt-4 text-sm text-slate-500">
            The form design is ready. We will connect it to Supabase before
            deployment so messages are stored securely.
          </p>

        </motion.form>

      </section>

    </main>
  );
}