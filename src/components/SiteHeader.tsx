"use client";

import Image from "next/image";
import logo from "../app/logo.jpeg";

export default function SiteHeader() {
  return (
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
        <nav className="hidden items-center gap-8 lg:flex">

          {/* COMPETENCIES */}
          <div className="group relative">
            <button
              type="button"
              className="flex items-center gap-2 font-bold text-slate-600 transition hover:text-[#005eb8]"
            >
              Competencies
              <span className="text-xs">⌄</span>
            </button>

            <div className="invisible absolute left-1/2 top-full z-50 mt-4 w-60 -translate-x-1/2 rounded-2xl border border-blue-100 bg-white p-3 opacity-0 shadow-xl transition-all duration-200 group-hover:visible group-hover:opacity-100">
              <a
                href="/oracle"
                className="block rounded-xl px-4 py-3 font-semibold text-[#003b7a] hover:bg-blue-50"
              >
                Oracle
              </a>

              <a
                href="/microsoft-dynamics"
                className="block rounded-xl px-4 py-3 font-semibold text-[#003b7a] hover:bg-blue-50"
              >
                Microsoft Dynamics
              </a>

              <a
                href="/sap"
                className="block rounded-xl px-4 py-3 font-semibold text-[#003b7a] hover:bg-blue-50"
              >
                SAP
              </a>
            </div>
          </div>

          {/* SOLUTIONS */}
          <div className="group relative">
            <button
              type="button"
              className="flex items-center gap-2 font-bold text-slate-600 transition hover:text-[#005eb8]"
            >
              Solutions
              <span className="text-xs">⌄</span>
            </button>

            <div className="invisible absolute left-1/2 top-full z-50 mt-4 w-64 -translate-x-1/2 rounded-2xl border border-blue-100 bg-white p-3 opacity-0 shadow-xl transition-all duration-200 group-hover:visible group-hover:opacity-100">
              <a
                href="/artemis-methodology"
                className="block rounded-xl px-4 py-3 font-semibold text-[#003b7a] hover:bg-blue-50"
              >
                Artemis Methodology
              </a>

              <a
                href="/testing-automation"
                className="block rounded-xl px-4 py-3 font-semibold text-[#003b7a] hover:bg-blue-50"
              >
                ERP Testing Automation
              </a>
            </div>
          </div>

          {/* RESOURCES */}
          <div className="group relative">
            <button
              type="button"
              className="flex items-center gap-2 font-bold text-slate-600 transition hover:text-[#005eb8]"
            >
              Resources
              <span className="text-xs">⌄</span>
            </button>

            <div className="invisible absolute left-1/2 top-full z-50 mt-4 w-60 -translate-x-1/2 rounded-2xl border border-blue-100 bg-white p-3 opacity-0 shadow-xl transition-all duration-200 group-hover:visible group-hover:opacity-100">
              <a
                href="/blogs"
                className="block rounded-xl px-4 py-3 font-semibold text-[#003b7a] hover:bg-blue-50"
              >
                Blogs
              </a>

              <a
                href="/events"
                className="block rounded-xl px-4 py-3 font-semibold text-[#003b7a] hover:bg-blue-50"
              >
                Events
              </a>

              <a
                href="/case-studies"
                className="block rounded-xl px-4 py-3 font-semibold text-[#003b7a] hover:bg-blue-50"
              >
                Case Studies
              </a>
            </div>
          </div>

          {/* COMPANY */}
          <div className="group relative">
            <button
              type="button"
              className="flex items-center gap-2 font-bold text-slate-600 transition hover:text-[#005eb8]"
            >
              Company
              <span className="text-xs">⌄</span>
            </button>

            <div className="invisible absolute left-1/2 top-full z-50 mt-4 w-60 -translate-x-1/2 rounded-2xl border border-blue-100 bg-white p-3 opacity-0 shadow-xl transition-all duration-200 group-hover:visible group-hover:opacity-100">
              <a
                href="/about"
                className="block rounded-xl px-4 py-3 font-semibold text-[#003b7a] hover:bg-blue-50"
              >
                About Us
              </a>

              <a
                href="/contact"
                className="block rounded-xl px-4 py-3 font-semibold text-[#003b7a] hover:bg-blue-50"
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
  );
}