
"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Mail } from "lucide-react";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#F2EEE5] px-6 py-28 md:px-12 md:py-36"
    >
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-12 flex items-center gap-3">
          <span className="h-px w-8 bg-[#252521]" />
          <span className="text-[10px] uppercase tracking-[0.25em] text-[#77766F]">
            03 — Let's connect
          </span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="mb-6 text-sm tracking-wide text-[#77766F]">
            HAVE AN IDEA, AN OPPORTUNITY OR JUST WANT TO SAY HELLO?
          </p>

          <h2 className="max-w-5xl font-serif text-6xl leading-[0.95] tracking-tight text-[#252521] sm:text-7xl md:text-8xl lg:text-9xl">
            Let's make
            <br />
            something
            <br />
            <span className="italic text-[#C9A6A2]">meaningful.</span>
          </h2>

          <div className="mt-14 flex flex-col gap-8 border-t border-[#252521]/20 pt-8 md:flex-row md:items-end md:justify-between">
            <div className="max-w-sm">
              <p className="text-sm leading-7 text-[#252521]/70">
                I'm open to exciting opportunities, collaborations and
                conversations about building great digital experiences.
              </p>

              <a
                href="mailto:giftolatunbosun@gmail.com"
                className="mt-7 inline-flex items-center gap-3 border-b border-[#252521] pb-2 text-xs tracking-widest text-[#252521] transition-colors hover:text-[#A77978]"
              >
                <Mail size={16} />
                GET IN TOUCH
                <ArrowUpRight size={16} />
              </a>
            </div>

            <span className="font-serif text-2xl italic text-[#A77978]">
              Looking forward to hearing from you.
            </span>
          </div>
        </motion.div>
      </div>

      <div className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full border border-[#A9B99A]/40" />
      <div className="pointer-events-none absolute -right-16 top-36 h-48 w-48 rounded-full border border-dashed border-[#C9A6A2]/60" />
    </section>
  );
}
