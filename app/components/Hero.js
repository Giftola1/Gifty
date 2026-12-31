
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Code2, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[calc(100vh-78px)] overflow-hidden bg-[#F2EEE5] text-[#252521]"
    >
      {/* Subtle technical background */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.12]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(#77766F 1px, transparent 1px), linear-gradient(90deg, #77766F 1px, transparent 1px)",
            backgroundSize: "65px 65px",
            maskImage:
              "linear-gradient(to right, black, transparent 75%)",
          }}
        />
      </div>

      {/* Decorative orbital detail */}
      <div className="absolute top-24 right-[12%] w-72 h-72 rounded-full border border-[#C9A6A2]/30 pointer-events-none" />
      <div className="absolute top-32 right-[15%] w-60 h-60 rounded-full border border-dashed border-[#A9B99A]/50 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-20 min-h-[calc(100vh-78px)] flex items-center">
        <div className="grid md:grid-cols-2 gap-14 lg:gap-20 items-center w-full">

          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-3 mb-8">
              <span className="w-8 h-px bg-[#A77978]" />
              <span className="text-[10px] tracking-[0.25em] uppercase text-[#77766F]">
                Hello, I'm Olatunbosun Gift Esther
              </span>
            </div>

            <h1 className="font-serif text-[clamp(3.5rem,7vw,6.5rem)] leading-[0.98] tracking-[-0.055em]">
              Building
              <br />
              thoughtful
              <br />
              <span className="italic text-[#A77978]">digital</span>
              <br />
              experiences.
            </h1>

            <p className="mt-8 max-w-md text-sm md:text-base leading-8 text-[#77766F]">
              I'm a frontend developer who enjoys bringing ideas to life
              through clean code, thoughtful interfaces and a little
              creative curiosity.
            </p>

            <div className="flex flex-wrap gap-3 mt-7">
              {["FRONTEND DEVELOPMENT", "UI ENGINEERING", "CREATIVE THINKING"].map(
                (skill) => (
                  <span
                    key={skill}
                    className="text-[9px] tracking-[0.12em] border border-[#252521]/15 rounded-full px-3 py-2 text-[#77766F]"
                  >
                    {skill}
                  </span>
                )
              )}
            </div>

            <div className="flex flex-wrap items-center gap-4 mt-10">
              <a
                href="#projects"
                className="flex items-center gap-3 bg-[#fff] text-[#F2EEE5] px-6 py-4 rounded-full text-xs tracking-wider hover:bg-[#A77978] transition-colors"
              >
                EXPLORE MY WORK
                <ArrowUpRight size={15} />
              </a>

              <a
                href="#contact"
                className="flex items-center gap-2 text-xs tracking-wider text-[#252521] hover:text-[#A77978] transition-colors"
              >
                LET'S CONNECT <ArrowUpRight size={14} />
              </a>
            </div>

            <div className="mt-16 pt-6 border-t border-[#252521]/15 grid grid-cols-2 max-w-md">
              <div>
                <p className="text-[9px] tracking-[0.2em] text-[#77766F] uppercase">
                  Currently
                </p>
                <p className="text-xs mt-2">Learning & building</p>
              </div>

              <div>
                <p className="text-[9px] tracking-[0.2em] text-[#77766F] uppercase">
                  Location
                </p>
                <p className="text-xs mt-2">Nigeria · Earth</p>
              </div>
            </div>
          </motion.div>

          {/* Right visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative max-w-md mx-auto w-full"
          >
            <div className="absolute -inset-8 rounded-full border border-[#A77978]/20 pointer-events-none" />
         <div className="relative lg:-translate-y-15 w-[280px] h-[350px] md:w-[370px] md:h-[460px] rounded-[180px_180px_35px_35px] border border-[#A77978]/50 p-2 bg-gradient-to-b from-[#A9B99A]/30 to-[#C9A6A2]/20 shadow-[0_0_60px_rgba(201,166,162,0.2)]">

            <div className="relative w-full h-full rounded-[180px_180px_28px_28px] overflow-hidden bg-[#E4DED2]">
              <Image
                src="/images/gift.png"
                alt="Gift - Frontend Developer"
                fill
                priority
                sizes="(max-width: 768px) 280px, 370px"
                className="object-cover object-center"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#252521]/30 via-transparent to-transparent" />
            </div>
          </div>

         

            {/* Floating technical labels */}
              <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -left-3 md:left-0 top-20 bg-[#F2EEE5]/95 backdrop-blur-xl border border-[#A9B99A]/50 rounded-2xl p-4 shadow-xl"
          >
            <div className="absolute -left-8 top-[22%] bg-[#F2EEE5] border border-[#252521]/10 shadow-sm px-4 py-3">
              <div className="flex items-center gap-2">
                <Code2 size={14} className="text-[#A77978]" />
                <span className="text-[9px] tracking-widest">CODE / CREATE</span>
              </div>
            </div>
            </motion.div>
   <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}>
            <div className="absolute -right-5 bottom-[22%] bg-[#A9B99A] px-4 py-3 shadow-sm">
              <div className="flex items-center gap-2">
                <Sparkles size={14} className="text-[#252521]" />
                <span className="text-[9px] tracking-widest text-[#252521]">
                  ALWAYS CURIOUS
                </span>
              </div>
            </div>
            </motion.div>

            <div className="absolute -bottom-7 left-1/2 -translate-x-1/2 text-center whitespace-nowrap">
              <p className="text-[9px] tracking-[0.3em] text-[#77766F]">
                FIG. 001 — THE CREATIVE MIND
              </p>
            </div>
            <div/>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
