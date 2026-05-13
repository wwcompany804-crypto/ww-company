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
  React.useEffect(() => {
    const glow = document.getElementById("cursor-glow");

    const moveGlow = (e: MouseEvent) => {
      if (!glow) return;
      glow.animate(
        {
          left: `${e.clientX}px`,
          top: `${e.clientY}px`,
        },
        {
          duration: 400,
          fill: "forwards",
        }
      );
    };

    window.addEventListener("mousemove", moveGlow);

    return () => window.removeEventListener("mousemove", moveGlow);
  }, []);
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
    <main className="min-h-screen bg-[#050814] text-white overflow-hidden antialiased scroll-smooth relative">
      <div className="pointer-events-none fixed inset-0 z-[1] hidden md:block">
        <div
          id="cursor-glow"
          className="absolute h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#d4af37]/30 bg-[#d4af37]/10 blur-xl"
        />
      </div>
      <section className="relative min-h-screen flex items-center justify-center px-6 py-24 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.18),transparent_34%),radial-gradient(circle_at_bottom,rgba(25,72,126,0.55),transparent_45%)]" />
        <div className="absolute inset-0 opacity-[0.035] bg-[radial-gradient(circle_at_center,white_1px,transparent_1px)] bg-[size:18px_18px]" />
        <img
          src="/worldwide-globe.png"
          alt="World Wide Background"
          className="absolute inset-0 h-full w-full object-cover opacity-30 blur-[1px] scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050814]/25 via-[#050814]/40 to-[#050814]/80" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: "easeOut" }}
          className="relative z-10 max-w-6xl mx-auto text-center"
        >
          <motion.div
            animate={{ y: [0, -8, 0], scale: [1, 1.015, 1] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="mx-auto mb-10 h-40 w-40 rounded-full overflow-hidden border border-[#d4af37]/40 shadow-[0_0_100px_rgba(212,175,55,0.28)] bg-[#050814]"
          >
            <img
              src="/worldwide-globe.png"
              alt="World Wide Globe"
              className="h-full w-full object-cover"
            />
          </motion.div>

          <p className="tracking-[0.45em] text-xs md:text-sm text-[#d4af37] uppercase mb-5">
            World Wide
          </p>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-semibold tracking-tight leading-[0.95] drop-shadow-[0_0_35px_rgba(0,0,0,0.35)]">
            Right product.
            <br />
            Right partner.
            <br />
            Right market.
          </h1>

          <p className="mt-8 max-w-3xl mx-auto text-lg md:text-xl text-white/75 leading-relaxed">
            We connect authentic products with strategic global partners — creating simple, reliable and scalable opportunities for everyone involved.
          </p>

          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#contact"
              className="group rounded-full bg-[#d4af37] px-7 py-4 text-[#050814] font-semibold shadow-[0_0_30px_rgba(212,175,55,0.25)] flex items-center gap-2 hover:scale-[1.02] transition-all duration-300"
            >
              Start a conversation
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </a>
          </div>
        </motion.div>
      </section>

      <section className="px-6 py-24 border-t border-white/10 relative">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#d4af37]/25 to-transparent" />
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
                className="group rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 hover:bg-white/[0.07] hover:border-[#d4af37]/30 hover:shadow-[0_0_35px_rgba(212,175,55,0.12)] hover:scale-[1.025] transition-all duration-500"
              >
                <item.icon className="h-8 w-8 text-[#d4af37] mb-7" />
                <h3 className="text-2xl font-semibold mb-4">{item.title}</h3>
                <p className="text-white/65 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-24 bg-white/[0.02] border-y border-white/10 relative">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#d4af37]/20 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#d4af37]/20 to-transparent" />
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
              className="flex gap-5 rounded-3xl border border-white/10 bg-[#050814]/70 p-6 hover:border-[#d4af37]/20 hover:bg-white/[0.035] transition-all duration-300"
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
          <div className="group rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 hover:bg-white/[0.07] hover:border-[#d4af37]/30 hover:shadow-[0_0_35px_rgba(212,175,55,0.12)] hover:scale-[1.025] transition-all duration-500">
            <Compass className="h-8 w-8 text-[#d4af37] mb-6" />
            <h3 className="text-2xl font-semibold mb-3">Vision</h3>
            <p className="text-white/65 leading-relaxed">
              Building trusted global connections through strategic partnerships.
            </p>
          </div>

          <div className="group rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 hover:bg-white/[0.07] hover:border-[#d4af37]/30 hover:shadow-[0_0_35px_rgba(212,175,55,0.12)] hover:scale-[1.025] transition-all duration-500">
            <Handshake className="h-8 w-8 text-[#d4af37] mb-6" />
            <h3 className="text-2xl font-semibold mb-3">Partnerships</h3>
            <p className="text-white/65 leading-relaxed">
              Focused relationships designed for long-term mutual benefit.
            </p>
          </div>

          <div className="group rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 hover:bg-white/[0.07] hover:border-[#d4af37]/30 hover:shadow-[0_0_35px_rgba(212,175,55,0.12)] hover:scale-[1.025] transition-all duration-500">
            <Globe2 className="h-8 w-8 text-[#d4af37] mb-6" />
            <h3 className="text-2xl font-semibold mb-3">Global Reach</h3>
            <p className="text-white/65 leading-relaxed">
              Connecting opportunity, products and markets worldwide.
            </p>
          </div>
        </div>
      </section>

      <section id="contact" className="px-6 py-24 border-t border-white/10 relative">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#d4af37]/25 to-transparent" />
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
            className="group relative inline-flex h-16 min-w-16 items-center justify-center overflow-hidden rounded-full border border-white/15 bg-white/95 px-6 text-[#050814] shadow-[0_0_30px_rgba(255,255,255,0.08)] transition-all duration-700 ease-out hover:min-w-[310px] hover:border-[#d4af37]/50 hover:bg-[#d4af37] hover:shadow-[0_0_45px_rgba(212,175,55,0.28)]"
          >
            <span className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.35),transparent_38%)] opacity-0 transition-opacity duration-700 group-hover:opacity-100" />

            <span className="relative z-10 flex items-center justify-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-full text-2xl text-[#050814] transition-all duration-700 group-hover:scale-125 group-hover:text-white group-hover:drop-shadow-[0_0_12px_rgba(255,255,255,0.9)]">
                ⚡
              </span>

              <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold tracking-wide text-[#0b2a4a] opacity-0 transition-all duration-700 group-hover:max-w-[240px] group-hover:opacity-100">
                wwcompany804@gmail.com
              </span>
            </span>
          </a>
        </div>
      </section>

      <footer className="px-6 py-10 border-t border-white/10 text-center text-white/40 text-sm">
        © {new Date().getFullYear()} World Wide. Built on trust, simplicity, strategy and global execution.
      </footer>
    </main>
  );
}
