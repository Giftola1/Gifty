
"use client";

import { ArrowUpRight, Github, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#252521] px-6 py-10 text-[#F2EEE5] md:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-10 border-b border-[#F2EEE5]/15 pb-10 md:flex-row md:items-end md:justify-between">
          <div>
            <a href="#home" className="font-serif text-4xl tracking-tight">
              Gift<span className="text-[#C9A6A2]">.</span>
            </a>
            <p className="mt-3 text-xs tracking-wide text-[#F2EEE5]/50">
              Frontend Developer · Building with intention.
            </p>
          </div>

          <div className="flex flex-wrap gap-7 text-[10px] tracking-[0.2em] text-[#F2EEE5]/70">
            <a href="#home" className="transition-colors hover:text-[#C9A6A2]">HOME</a>
            <a href="#about" className="transition-colors hover:text-[#C9A6A2]">ABOUT</a>
            <a href="#projects" className="transition-colors hover:text-[#C9A6A2]">PROJECTS</a>
            <a href="#contact" className="transition-colors hover:text-[#C9A6A2]">CONTACT</a>
          </div>
        </div>

        <div className="flex flex-col gap-5 pt-7 text-[10px] tracking-wide text-[#F2EEE5]/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Olatunbosun Gift Esther. All rights reserved.</p>

          <p className="flex items-center gap-2">
            DESIGNED & BUILT WITH CURIOSITY
            <span className="text-[#C9A6A2]">♡</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
