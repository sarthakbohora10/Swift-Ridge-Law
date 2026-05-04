"use client";

import Image from "next/image";
import { useState } from "react";
import logo from "../assets/logo.png";

const links = [
  "About",
  "Professional Strengths",
  "Practice Areas",
  "Approach",
  "Contact",
];

const toId = (l: string) => l.toLowerCase().replace(/\s+/g, "-");

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
    setOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-30">
      <div className="bg-white/95 backdrop-blur-md border-b border-[#E6E4DE]">

        {/* Main bar */}
        <div className="max-w-7xl mx-auto flex items-center justify-between px-5 md:px-10 py-3 md:py-4">

          {/* Logo */}
          <Image
            src={logo}
            alt="Swift Ridge Law"
            height={44}
            width={140}
            className="object-contain invert flex-shrink-0"
          />

          {/* Desktop links — only on lg+ */}
          <ul className="hidden lg:flex items-center gap-8 xl:gap-10">
            {links.map((l) => (
              <li key={l}>
                <button
                  onClick={() => scrollTo(toId(l))}
                  className="text-[#1A1A1A]/65 hover:text-[#B8963E] transition text-xs tracking-widest uppercase font-medium"
                >
                  {l}
                </button>
              </li>
            ))}
          </ul>

          {/* Desktop CTA — only on lg+ */}
          <div className="hidden lg:block flex-shrink-0">
            <a
              href="#contact"
              className="px-5 py-2 rounded-full bg-[#B8963E] text-white text-sm font-semibold hover:bg-[#a07e32] transition"
            >
              Consultation
            </a>
          </div>

          {/* Hamburger — visible below lg */}
          <button
            className="lg:hidden flex items-center justify-center w-10 h-10 rounded-lg text-[#1A1A1A] hover:bg-[#F8F7F3] transition"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {open
                ? <path d="M6 6l10 10M6 16L16 6" />
                : <><path d="M3 7h16" /><path d="M3 12h16" /><path d="M3 17h16" /></>}
            </svg>
          </button>

        </div>

        {/* Mobile / Tablet Drawer */}
        {open && (
          <div className="lg:hidden border-t border-[#E6E4DE] bg-white">
            <div className="max-w-7xl mx-auto px-5 md:px-10 py-4">

              {/* Nav links */}
              <ul className="flex flex-col">
                {links.map((l, i) => (
                  <li key={l}>
                    <button
                      onClick={() => scrollTo(toId(l))}
                      className="w-full flex items-center justify-between py-4 text-sm uppercase tracking-widest text-[#1A1A1A]/70 hover:text-[#B8963E] transition font-medium text-left"
                    >
                      {l}
                      <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-[#B8963E]/60">
                        <path d="M4 8h8M9 5l3 3-3 3" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                    {i < links.length - 1 && <div className="h-px bg-[#E6E4DE]" />}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <div className="pt-5 pb-2">
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="block w-full py-3.5 text-center bg-[#B8963E] text-white rounded-full font-semibold text-sm hover:bg-[#a07e32] transition tracking-wide"
                >
                  Book a Consultation
                </a>
              </div>

            </div>
          </div>
        )}

      </div>
    </nav>
  );
}
