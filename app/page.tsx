"use client";

"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Globe2,
  Handshake,
  ShieldCheck,
  Compass,
  TrendingUp,
} from "lucide-react";

export default function WorldWideHomepage() {
  const values = [
    {
      icon: ShieldCheck,
      title: "Trust",
      text: "Reliable partnerships built on clarity, simplicity and long-term thinking.",
    },
    {
      icon: Handshake,
      title: "Strategic Fit",
      text: "Connecting the right products with the right global partners and markets.",
    },
    {
      icon: TrendingUp,
      title: "Growth",
      text: "Focused opportunities designed for sustainable international expansion.",
    },
  ];

  const process = [
    "We identify authentic products with global potential.",
    "We define the strongest strategic market fit.",
    "We connect products, partners and opportunity.",
    "We support execution through trust and simplicity.",
  ];

  return (
    <main className="min-h-screen bg-[#050814] text-white overflow-hidden">
      <section className="relative min-h-screen flex items-center justify-center px-6 py-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.18),transparent_34%),radial-gradient(circle_at_bottom,rgba(25,72,126,0.55),transparent_45%)]" />
        <img
  src="/worldwide-globe.png"
  alt="World Wide Background"
  className="absolute inset-0 w-full h-full object-cover opacity-20"
/>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 max-w-6xl mx-auto text-center"
        >
          <div className="mx-auto mb-10 h-40 w-40 rounded-full overflow-hidden border border-[#d4af37]/40 shadow-[0_0_100px_rgba(212,175,55,0.28)] bg-[#050814]">
            <img
              src="/worldwide-globe.png"
              alt="World Wide Globe"
              className="h-full w-full object-cover"
            />
          </div>

          <p className="tracking-[0.45em] text-xs md:text-sm text-[#d4af37] uppercase mb-5">
            World Wide
          </p>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-semibold tracking-tight leading-[0.95]">
            Right product.
            <br />
            Right partner.
            <br />
            Right market.
          </h1>

          <p className="mt-8 max-w-3xl mx-auto text-lg md:text-xl text-white/70 leading-relaxed">
            We connect authentic products with strategic global partners — creating simple, reliable and scalable opportunities for everyone involved.
          </p>

          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#contact"
              className="group rounded-full bg-[#d4af37] px-7 py-4 text-[#050814] font-semibold shadow-lg shadow-[#d4af37]/20 flex items-center gap-2"
            >
              Start a conversation
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </a>
          </div>
        </motion.div>
      </section>

      <section className="px-6 py-24 border-t border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-3xl mb-16">
            <p className="text-[#d4af37] uppercase tracking-[0.35em] text-xs mb-5">
              Our Philosophy
            </p>

            <h2 className="text-4xl md:text-6xl font-semibold tracking-tight mb-6">
              Strategic partnerships built for long-term global growth.
            </h2>

            <p className="text-white/70 text-lg leading-relaxed">
              We focus on authentic opportunities, trusted relationships and controlled international scale.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {values.map((item) => (
              <div
                key={item.title}
                className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 hover:bg-white/[0.07] transition"
              >
                <item.icon className="h-8 w-8 text-[#d4af37] mb-7" />
                <h3 className="text-2xl font-semibold mb-4">{item.title}</h3>
                <p className="text-white/65 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-24 bg-white/[0.02] border-y border-white/10">
        <div className="max-w-5xl mx-auto text-center mb-14">
          <p className="text-[#d4af37] uppercase tracking-[0.35em] text-xs mb-5">
            Process
          </p>

          <h2 className="text-4xl md:text-6xl font-semibold tracking-tight">
            Action. Momentum. Execution.
          </h2>
        </div>

        <div className="max-w-5xl mx-auto space-y-5">
          {process.map((step, index) => (
            <div
              key={step}
              className="flex gap-5 rounded-3xl border border-white/10 bg-[#050814]/70 p-6"
            >
              <div className="h-11 w-11 rounded-full bg-[#d4af37]/15 text-[#d4af37] flex items-center justify-center font-semibold shrink-0">
                {index + 1}
              </div>

              <p className="text-lg md:text-xl text-white/75 leading-relaxed text-left">
                {step}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-24">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
          <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8">
            <Compass className="h-8 w-8 text-[#d4af37] mb-6" />
            <h3 className="text-2xl font-semibold mb-3">Vision</h3>
            <p className="text-white/65 leading-relaxed">
              Building trusted global connections through strategic partnerships.
            </p>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8">
            <Handshake className="h-8 w-8 text-[#d4af37] mb-6" />
            <h3 className="text-2xl font-semibold mb-3">Partnerships</h3>
            <p className="text-white/65 leading-relaxed">
              Focused relationships designed for long-term mutual benefit.
            </p>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8">
            <Globe2 className="h-8 w-8 text-[#d4af37] mb-6" />
            <h3 className="text-2xl font-semibold mb-3">Global Reach</h3>
            <p className="text-white/65 leading-relaxed">
              Connecting opportunity, products and markets worldwide.
            </p>
          </div>
        </div>
      </section>

      <section id="contact" className="px-6 py-24 border-t border-white/10">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-[#d4af37] uppercase tracking-[0.35em] text-xs mb-5">
            Contact
          </p>

          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight mb-6">
            Let’s create the right connection.
          </h2>

          <p className="text-white/70 text-lg mb-10">
            For strategic opportunities and global partnerships.
          </p>

          <a
            href="mailto:wwcompany804@gmail.com"
            className="inline-flex items-center gap-2 rounded-full bg-white text-[#050814] px-8 py-4 font-semibold hover:bg-[#d4af37] transition"
          >
            wwcompany804@gmail.com
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </section>

      <footer className="px-6 py-10 border-t border-white/10 text-center text-white/40 text-sm">
        © {new Date().getFullYear()} World Wide. Built on trust, simplicity and strategic growth.
      </footer>
    </main>
  );
}
