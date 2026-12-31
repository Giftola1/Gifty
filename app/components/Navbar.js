
"use client";

import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full bg-[#F2EEE5]/95 backdrop-blur-xl border-b border-[#252521]/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 h-[78px] flex items-center justify-between">

        <a href="#home" className="flex items-center gap-3">
          <span className="font-serif italic text-2xl text-[#A77978]">g.</span>
          <span className="text-[11px] tracking-[0.22em] font-medium text-[#252521]">
            GIFT ESTHER
          </span>
        </a>

        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link, index) => (
            <a
              key={link.name}
              href={link.href}
              className="group flex items-center gap-1 text-[11px] tracking-[0.14em] uppercase text-[#77766F] hover:text-[#A77978] transition-colors"
            >
              <span className="text-[9px] text-[#A77978] opacity-0 group-hover:opacity-100 transition-opacity">
                0{index + 1}
              </span>
              {link.name}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="hidden md:flex items-center gap-2 text-[11px] tracking-wider text-[#252521] border border-[#252521]/20 rounded-full px-5 py-3 hover:bg-[#252521] hover:text-[#F2EEE5] transition-all"
        >
          LET'S TALK <ArrowUpRight size={13} />
        </a>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-[#252521]"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-[#252521]/10 bg-[#F2EEE5] px-6 py-7 flex flex-col gap-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-xs tracking-[0.2em] uppercase text-[#252521]"
            >
              {link.name}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
