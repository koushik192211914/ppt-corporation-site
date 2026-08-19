"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import logo from "../logo.jpeg";

const functions = [
  {
    title: "Financial & Enterprise Management",
    items: [
      "Financial Management",
      "Enterprise Performance Management",
      "ERP Analytics",
      "Risk Management & Compliance",
      "Procurement",
    ],
  },
  {
    title: "Human Capital Management",
    items: [
      "Human Resources",
      "Talent Management",
      "Workforce Management",
      "Payroll",
      "HCM Analytics",
    ],
  },
  {
    title: "Supply Chain & Operations",
    items: [
      "Supply Chain Planning",
      "Inventory Management",
      "Manufacturing",
      "Maintenance",
      "Order Management",
      "Logistics",
    ],
  },
  {
    title: "Project & Procurement",
    items: [
      "Project Management",
      "Procurement",
      "Product Lifecycle Management",
    ],
  },
  {
    title: "Customer Experience",
    items: ["Marketing", "Sales", "Service"],
  },
];

export default function OraclePage() {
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
        <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-[#00a4df]/30 blur-3xl" />
        <div className="absolute -right-28 bottom-0 h-80 w-80 rounded-full bg-cyan-200/20 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-24 lg:grid-cols-[1.1fr_.9fr] lg:px-8 lg:py-32">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="text-xs font-black uppercase tracking-[0.2em] text-cyan-200">
              Oracle ERP Services
            </p>
            <h1 className="mt-6 text-5xl font-bold leading-tight text-white md:text-6xl">
              Oracle ERP
              <span className="block text-cyan-200">Expertise.</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-blue-100">
              With 13+ years of experience and 20+ customers served globally,
              Process Point provides end-to-end Oracle Cloud ERP services for
              efficiency, cost-effectiveness, and operational excellence.
            </p>
            <a
              href="/#contact"
              className="mt-9 inline-block rounded-full bg-white px-7 py-4 font-bold text-[#005eb8] transition hover:-translate-y-1 hover:shadow-2xl"
            >
              Schedule a Consultation
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15 }}
            className="rounded-[2rem] border border-white/20 bg-white/10 p-8 shadow-2xl backdrop-blur"
          >
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-cyan-200">
              Our Oracle ERP Services
            </p>
            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {[
                "Strategic Consulting",
                "ERP Assessment",
                "Implementation",
                "Migration Services",
                "Support & Maintenance",
              ].map((service) => (
                <div
                  key={service}
                  className="rounded-xl border border-white/15 bg-white/10 p-4 font-semibold text-white"
                >
                  {service}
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
        <h2 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight text-[#003b7a]">
          Oracle solutions across every critical business function.
        </h2>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
          We deliver end-to-end Oracle solutions that help enterprises improve
          operations, enhance productivity, and drive sustainable growth.
        </p>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {functions.map((group, index) => (
            <motion.article
              key={group.title}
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
                {group.title}
              </h3>
              <ul className="mt-6 space-y-3">
                {group.items.map((item) => (
                  <li key={item} className="flex gap-3 text-slate-600">
                    <span className="font-bold text-[#005eb8]">âœ“</span>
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
              ["Legacy Systems to Oracle EBS", "Transitioning traditional ERP systems with minimal operational disruption."],
              ["On-Premise to Oracle Cloud", "Moving businesses to modern cloud ERP for greater scalability."],
              ["Cross-Platform Integrations", "Connecting Oracle ERP with third-party systems without disruption."],
              ["Custom ERP Enhancements", "Upgrading existing Oracle solutions for performance and functionality."],
            ].map(([title, text]) => (
              <article
                key={title}
                className="rounded-3xl bg-white p-7 shadow-sm"
              >
                <h3 className="text-xl font-bold text-[#003b7a]">{title}</h3>
                <p className="mt-4 leading-7 text-slate-600">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <p className="text-xs font-black uppercase tracking-[0.2em] text-[#005eb8]">
          Success Stories
        </p>
        <h2 className="mt-4 text-4xl font-bold text-[#003b7a]">
          Proven Oracle outcomes.
        </h2>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {[
            "Enabling Supply Chain Efficiency for a Dairy Company via a Multi-Phase ERP Roadmap",
            "Migrating Microsoft Great Plains ERP to Oracle EBS for a Global Online Gaming Company",
            "Implementing Oracle ERP Cloud for a Leading Logistics Company",
          ].map((title, index) => (
            <motion.article
              key={title}
              whileHover={{ y: -8 }}
              className="rounded-3xl bg-gradient-to-br from-[#003b7a] to-[#0079d1] p-8 text-white shadow-xl"
            >
              <p className="text-sm font-black text-cyan-200">CASE STUDY 0{index + 1}</p>
              <h3 className="mt-6 text-2xl font-bold leading-tight">{title}</h3>
              <a
                href="/case-studies"
                className="mt-8 inline-block font-bold text-cyan-200"
              >
                Read More 
              </a>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="px-5 pb-24 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-[2.5rem] bg-[#003b7a] px-8 py-16 text-center text-white">
          <h2 className="text-4xl font-bold">
            Get in touch with our Oracle ERP experts.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-blue-100">
            Ready to accelerate your ERP deployment? Contact Process Point to
            discuss your enterprise needs and transformation goals.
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
