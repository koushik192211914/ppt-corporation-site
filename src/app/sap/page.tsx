"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import logo from "../logo.jpeg";

const groups: [string, string[]][] = [
  [
    "Finance & Operations",
    [
      "Financial Planning and Analysis",
      "Accounting and Financial Close",
      "Tax and Trade",
      "Quote to Cash",
      "Treasury and Working Capital",
    ],
  ],
  [
    "Human Resources",
    [
      "Core HR and Payroll",
      "Talent Management",
      "Workforce Management",
      "Sales Performance Management",
      "Digital Adoption",
    ],
  ],
  [
    "Supply Chain Management",
    [
      "Supply Chain Planning",
      "Procurement Management",
      "Manufacturing",
      "Product Lifecycle Management",
      "Supply Chain Logistics",
      "Enterprise Asset Management",
    ],
  ],
  [
    "Project Management",
    [
      "Project Planning and Scheduling",
      "Resource Management",
      "Time and Expense Tracking",
      "Budget and Cost Control",
      "Project Analytics",
    ],
  ],
  [
    "Commerce & Retail",
    [
      "E-commerce Platform",
      "Point of Sale Systems",
      "Customer Loyalty Programs",
      "Inventory Management",
      "Pricing and Promotions",
    ],
  ],
];

export default function SapPage() {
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

      <section className="relative isolate overflow-hidden bg-[#003b7a]">
        <div className="absolute -left-28 top-0 h-96 w-96 rounded-full bg-[#00a4df]/35 blur-3xl" />
        <div className="absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-cyan-200/20 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-24 lg:grid-cols-2 lg:px-8 lg:py-32">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="text-xs font-black uppercase tracking-[0.2em] text-cyan-200">
              SAP ERP Services
            </p>

            <h1 className="mt-6 text-5xl font-bold leading-tight text-white md:text-6xl">
              SAP ERP <span className="block text-cyan-200">Expertise.</span>
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-blue-100">
              End-to-end SAP ERP services delivering efficiency,
              cost-effectiveness, and operational excellence for seamless
              business transformation.
            </p>

            <a
              href="/#contact"
              className="mt-9 inline-block rounded-full bg-white px-7 py-4 font-bold text-[#005eb8] transition hover:-translate-y-1 hover:shadow-2xl"
            >
              Schedule a Consultation
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-[2rem] border border-white/20 bg-white/10 p-8 shadow-2xl backdrop-blur"
          >
            <p className="text-xs font-black uppercase tracking-[0.18em] text-cyan-200">
              Our SAP ERP Services
            </p>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {[
                "Strategic Consulting",
                "SAP Assessment",
                "Implementation",
                "Migration Services",
                "Support & Maintenance",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-xl border border-white/15 bg-white/10 p-5 font-bold text-white"
                >
                  {item}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <p className="text-xs font-black uppercase tracking-[0.2em] text-[#005eb8]">
          Business Functions
        </p>

        <h2 className="mt-4 text-4xl font-bold text-[#003b7a]">
          SAP solutions across critical business functions.
        </h2>

        <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
          Process Point helps organizations simplify operations, enhance
          agility, and build long-term growth with SAP.
        </p>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {groups.map(([title, items], index) => (
            <motion.article
              key={title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              whileHover={{ y: -6 }}
              className="rounded-3xl border border-blue-100 bg-white p-8 shadow-sm transition hover:shadow-xl hover:shadow-blue-100"
            >
              <p className="text-sm font-black text-[#00a4df]">
                0{index + 1}
              </p>

              <h3 className="mt-5 text-2xl font-bold text-[#003b7a]">
                {title}
              </h3>

              <ul className="mt-6 space-y-3">
                {items.map((item) => (
                  <li key={item} className="flex gap-3 text-slate-600">
                    <span className="font-bold text-[#005eb8]">-</span>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="bg-[#eaf6ff] px-5 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-[#005eb8]">
            ERP Migrations
          </p>

          <h2 className="mt-4 text-4xl font-bold text-[#003b7a]">
            ERP migrations we execute.
          </h2>

          <div className="mt-12 grid gap-5 lg:grid-cols-4">
            {[
              [
                "Legacy Systems to SAP S/4HANA",
                "Transition legacy ERP systems to SAP's intelligent cloud platform.",
              ],
              [
                "On-Premise to SAP Cloud",
                "Move to modern SAP SaaS ERP for greater scalability.",
              ],
              [
                "Cross-Platform Integrations",
                "Link SAP ERP with third-party business applications.",
              ],
              [
                "Custom ERP Enhancements",
                "Upgrade SAP solutions for better performance and functionality.",
              ],
            ].map(([title, text]) => (
              <article key={title} className="rounded-3xl bg-white p-7 shadow-sm">
                <h3 className="text-xl font-bold text-[#003b7a]">{title}</h3>
                <p className="mt-4 leading-7 text-slate-600">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-[2.5rem] bg-[#003b7a] px-8 py-16 text-center text-white">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-cyan-200">
            Process Point Technologies
          </p>

          <h2 className="mt-5 text-4xl font-bold">
            Ready to transform your business with SAP?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-blue-100">
            Let our ERP specialists help unlock the full potential of SAP for
            your organization.
          </p>

          <a
            href="/#contact"
            className="mt-8 inline-block rounded-full bg-white px-7 py-4 font-bold text-[#005eb8]"
          >
            Schedule a Consultation
          </a>
        </div>
      </section>
    </main>
  );
}