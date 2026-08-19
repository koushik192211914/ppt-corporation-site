"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import logo from "./logo.jpeg";

const navigation: {
  label: string;
  links: [string, string][];
}[] = [
  {
    label: "Competencies",
    links: [
      ["Oracle", "/oracle"],
      ["Microsoft Dynamics", "/microsoft-dynamics"],
      ["SAP", "/sap"],
    ],
  },
  {
    label: "Solutions",
    links: [
      ["Artemis Methodologies", "/artemis-methodology"],
      ["ERP Testing Automation", "/testing-automation"],
    ],
  },
  {
    label: "Resources",
    links: [
      ["Blogs", "/blogs"],
      ["Events", "/events"],
      ["Case Studies", "/case-studies"],
    ],
  },
  {
    label: "Company",
    links: [
      ["About Us", "/about"],
      ["Contact Us", "/contact"],
    ],
  },
];

const tools: [string, string, string, string[]][] = [
  [
    "ATLAS",
    "Business Architecture & Requirements",
    "Systematizes business capability mapping and requirements definition.",
    ["Capability mapping", "Requirement capture", "Business logic linking"],
  ],
  [
    "RADAR",
    "Risk Assessment & Discovery",
    "Identifies gaps between current and desired ERP configurations.",
    ["Gap analysis", "Platform fit scoring", "Risk assessment"],
  ],
  [
    "TRANSIT",
    "Data Migration & Transformation",
    "Ensures data quality, integrity, and a seamless legacy transition.",
    ["Data profiling", "Migration templates", "Automated validation"],
  ],
  [
    "EXAMINER",
    "Test Management & Automation",
    "Provides structured functional, integration, and end-to-end testing.",
    ["Test library", "Automated reporting", "Coverage analytics"],
  ],
  [
    "MENTOR",
    "Training & Enablement",
    "Supports user adoption through role-based learning paths.",
    ["Learning paths", "Training modules", "Progress tracking"],
  ],
  [
    "ILLUSTRATOR",
    "Process Documentation & Visualization",
    "Creates clear process documentation and interactive diagrams.",
    ["Process flows", "Visual documentation", "Multi-format exports"],
  ],
  [
    "SYNAPSE",
    "Integration & System Connectivity",
    "Manages API connections and system integration visibility.",
    ["Integration templates", "API management", "Real-time monitoring"],
  ],
];

const competencies = [
  [
    "Oracle",
    "Strategic Oracle ERP consulting, implementation, and support to optimize operations, reduce costs, and drive growth.",
    "/oracle",
  ],
  [
    "Microsoft Dynamics",
    "Strategic consulting and resource augmentation for Microsoft Dynamics to boost efficiency, scalability, and cost-effectiveness.",
    "/microsoft-dynamics",
  ],
  [
    "SAP",
    "Strategic consulting, implementation, and SAP ERP support to deliver scalable, cost-effective solutions.",
    "/sap",
  ],
];

export default function Home() {
  const [activeTool, setActiveTool] = useState(0);
  const [openMenu, setOpenMenu] = useState<number | null>(null);

  const currentTool = tools[activeTool];

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#f7fbff] text-[#0a2540]">
      {/* HEADER */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
          <a href="/" className="flex items-center gap-3">
            <Image
              src={logo}
              alt="Process Point Technologies"
              priority
              className="h-12 w-12 rounded-xl object-contain"
            />

            <span className="hidden text-lg font-bold text-[#003b7a] sm:block">
              Process Point Technologies
            </span>
          </a>

          <nav className="hidden items-center gap-8 lg:flex">
            {navigation.map((menu, index) => (
              <div
                key={menu.label}
                className="relative"
                onMouseEnter={() => setOpenMenu(index)}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <button className="flex items-center gap-1 text-sm font-bold text-slate-600 transition hover:text-[#005eb8]">
                  {menu.label}
                  <span className="text-xs">⌄</span>
                </button>

                <AnimatePresence>
                  {openMenu === index && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      className="absolute left-1/2 top-8 w-64 -translate-x-1/2 rounded-2xl border border-blue-100 bg-white p-3 shadow-2xl shadow-blue-100"
                    >
                      {menu.links.map(([link, href]) => (
                        <a
                          key={link}
                          href={href}
                          className="block rounded-xl px-4 py-3 text-sm font-semibold text-slate-600 hover:bg-blue-50 hover:text-[#005eb8]"
                        >
                          {link}
                        </a>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </nav>

          <a
            href="/contact"
            className="rounded-full bg-[#005eb8] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-1 hover:bg-[#003b7a]"
          >
            Talk to an Expert
          </a>
        </div>
      </header>

      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-[#003b7a] pt-20">
        <motion.div
          animate={{
            x: [0, 70, 0],
            y: [0, -35, 0],
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: 16,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -left-40 top-10 h-[34rem] w-[34rem] rounded-full bg-[#00a4df]/35 blur-3xl"
        />

        <motion.div
          animate={{
            x: [0, -60, 0],
            scale: [1.1, 0.9, 1.1],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -right-40 bottom-0 h-[32rem] w-[32rem] rounded-full bg-cyan-200/20 blur-3xl"
        />

        <div
          className="absolute inset-0 opacity-[0.13]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.4) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.4) 1px,transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        <div className="relative mx-auto grid min-h-[720px] max-w-7xl items-center gap-14 px-5 py-24 lg:grid-cols-[1.1fr_.9fr] lg:px-8">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xs font-black uppercase tracking-[0.22em] text-cyan-200"
            >
              ERP Consulting Services
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mt-6 max-w-3xl text-5xl font-bold leading-[1.02] tracking-tight text-white md:text-7xl"
            >
              ERP Implementation
              <span className="block bg-gradient-to-r from-cyan-200 to-white bg-clip-text text-transparent">
                Reinvented.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-7 max-w-xl text-lg leading-8 text-blue-100"
            >
              Break free from expensive, time-consuming ERP failures. Our
              tool-driven approach delivers faster, cheaper, better results.
            </motion.p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#contact"
                className="rounded-full bg-white px-7 py-4 font-bold text-[#005eb8] transition hover:-translate-y-1 hover:shadow-2xl"
              >
                Talk to an Expert
              </a>

              <a
                href="#tools"
                className="rounded-full border border-white/40 bg-white/10 px-7 py-4 font-bold text-white backdrop-blur transition hover:bg-white/20"
              >
                View Our Approach
              </a>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -3 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            className="rounded-[2rem] border border-white/25 bg-white/10 p-7 shadow-2xl backdrop-blur-xl"
          >
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-200">
              Proven Track Record
            </p>

            <svg viewBox="0 0 400 190" className="mt-5 w-full">
              <path
                d="M20 158 C80 138 108 171 155 105 S265 132 380 30"
                fill="none"
                stroke="#8ee7ff"
                strokeWidth="4"
                strokeLinecap="round"
              />

              <path
                d="M20 177 C100 167 164 160 236 124 S323 132 380 94"
                fill="none"
                stroke="white"
                strokeOpacity=".35"
                strokeWidth="2"
                strokeDasharray="8 9"
              />
            </svg>

            <div className="grid grid-cols-2 gap-3">
              {[
                ["13+", "Years of Experience"],
                ["40+", "Countries Served"],
                ["Multi-Platform", "Oracle, Dynamics, SAP"],
                ["$ Millions", "Delivered in Savings"],
              ].map(([number, label]) => (
                <div key={label} className="rounded-2xl bg-white p-4">
                  <p className="text-xl font-black text-[#005eb8]">
                    {number}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-slate-500">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* TOOLS */}
      <section id="tools" className="bg-white px-5 py-28 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-[#005eb8]">
            Our Seven ERP Tools
          </p>

          <h2 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight text-[#0a2540]">
            One connected implementation approach.
          </h2>

          <p className="mt-5 max-w-2xl leading-8 text-slate-600">
            Seven specialized tools systematize ERP expertise, reduce
            consultant dependency, and improve delivery.
          </p>

          <div className="mt-12 grid gap-8 lg:grid-cols-[.7fr_1.3fr]">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-1">
              {tools.map((item, index) => (
                <button
                  key={item[0]}
                  onClick={() => setActiveTool(index)}
                  className={`rounded-2xl px-5 py-4 text-left text-sm font-black transition ${
                    activeTool === index
                      ? "bg-[#005eb8] text-white shadow-xl shadow-blue-200"
                      : "border border-blue-100 bg-[#f7fbff] text-[#003b7a] hover:border-[#005eb8]"
                  }`}
                >
                  {item[0]}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.article
                key={currentTool[0]}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#003b7a] via-[#005eb8] to-[#0079d1] p-9 text-white shadow-2xl"
              >
                <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border-[32px] border-white/10" />

                <p className="relative text-sm font-black tracking-[0.18em] text-cyan-200">
                  {currentTool[0]}
                </p>

                <h3 className="relative mt-5 max-w-xl text-4xl font-bold">
                  {currentTool[1]}
                </h3>

                <p className="relative mt-6 max-w-xl text-lg leading-8 text-blue-100">
                  {currentTool[2]}
                </p>

                <div className="relative mt-9 grid gap-3 sm:grid-cols-3">
                  {currentTool[3].map((point) => (
                    <div
                      key={point}
                      className="rounded-xl border border-white/15 bg-white/10 p-4 text-sm font-semibold backdrop-blur"
                    >
                      {point}
                    </div>
                  ))}
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* COMPETENCIES */}
      <section id="expertise" className="bg-[#eaf6ff] px-5 py-28 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-[#005eb8]">
            Our Competencies
          </p>

          <h2 className="mt-4 text-4xl font-bold tracking-tight text-[#0a2540]">
            Expertise across the systems that run your business.
          </h2>

          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {competencies.map(([title, text, href], index) => (
              <motion.article
                key={title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="rounded-3xl bg-white p-8 shadow-sm transition hover:shadow-2xl hover:shadow-blue-100"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 font-black text-[#005eb8]">
                  {title.charAt(0)}
                </div>

                <h3 className="mt-8 text-2xl font-bold text-[#003b7a]">
                  {title}
                </h3>

                <p className="mt-4 leading-7 text-slate-600">{text}</p>

                <a
                  href={href}
                  className="mt-7 inline-block font-bold text-[#005eb8]"
                >
                  Learn More →
                </a>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* RESOURCES */}
      <section id="resources" className="bg-white px-5 py-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2">
          <article className="rounded-3xl border border-blue-100 bg-[#f7fbff] p-9">
            <p className="text-xs font-black tracking-[0.18em] text-[#005eb8]">
              BLOGS
            </p>

            <h3 className="mt-5 text-3xl font-bold text-[#003b7a]">
              ERP insights for better decisions.
            </h3>

            <a
              href="/blogs"
              className="mt-8 inline-block font-bold text-[#005eb8]"
            >
              Explore Blogs →
            </a>
          </article>

          <article className="rounded-3xl bg-[#003b7a] p-9 text-white shadow-xl">
            <p className="text-xs font-black tracking-[0.18em] text-cyan-200">
              EVENTS
            </p>

            <h3 className="mt-5 text-3xl font-bold">
              Connect with our ERP specialists.
            </h3>

            <a
              href="/events"
              className="mt-8 inline-block font-bold text-cyan-200"
            >
              View Events →
            </a>
          </article>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="px-5 py-24 lg:px-8">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-[#003b7a] px-8 py-20 text-center text-white shadow-2xl shadow-blue-200">
          <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full border-[35px] border-cyan-200/15" />

          <p className="relative text-xs font-black uppercase tracking-[0.2em] text-cyan-200">
            Contact Us
          </p>

          <h2 className="relative mx-auto mt-5 max-w-3xl text-4xl font-bold md:text-5xl">
            We are here to assist you with your digital transformation needs.
          </h2>

          <p className="relative mx-auto mt-6 max-w-xl text-lg leading-8 text-blue-100">
            Reach out today to discuss your ERP strategy, implementation, or
            support requirements.
          </p>

          <a
            href="/contact"
            className="relative mt-9 inline-block rounded-full bg-white px-8 py-4 font-bold text-[#005eb8] transition hover:-translate-y-1 hover:shadow-2xl"
          >
            Contact Process Point Technologies
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-blue-100 bg-white px-5 py-8 text-center text-sm text-slate-500">
        © 2026 Process Point Technologies. All rights reserved.
      </footer>
    </main>
  );
}