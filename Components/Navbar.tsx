"use client";

import Image from "next/image";
import { useState } from "react";
import logo from "../assets/logo.png";

const links = [
  "Home",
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
      const offset = 90;
      const top =
        el.getBoundingClientRect().top + window.scrollY - offset;

      window.scrollTo({ top, behavior: "smooth" });
    }
    setOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-30">
      <div className="backdrop-blur-md bg-[#0B1B2A]/70 border-b border-white/10">

        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 md:px-10 py-4">

          {/* Logo */}
          <div className="flex items-center">
            <Image
              src={logo}
              alt="Logo"
              height={60}
              width={60}
              className="object-contain"
            />
          </div>

          {/* Desktop Links */}
          <ul className="hidden md:flex items-center gap-10">
            {links.map((l) => (
              <li key={l}>
                <button
                  onClick={() => scrollTo(toId(l))}
                  className="text-white/80 hover:text-white transition text-sm tracking-widest uppercase"
                >
                  {l}
                </button>
              </li>
            ))}
          </ul>

          {/* CTA Button */}
          <div className="hidden md:block">
            <a
              href="#contact"
              className="px-5 py-2 rounded-full bg-white text-[#0B1B2A] text-sm font-semibold hover:scale-105 transition"
            >
              Consultation
            </a>
          </div>

          {/* Mobile Button */}
          <button
            className="md:hidden text-white"
            onClick={() => setOpen(!open)}
          >
            <svg width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 7h18M4 13h18M4 19h18" />
            </svg>
          </button>

        </div>

        {/* Mobile Menu */}
        {open && (
          <div className="md:hidden px-6 pb-6 pt-2 border-t border-white/10 flex flex-col gap-4">
            {links.map((l) => (
              <button
                key={l}
                onClick={() => scrollTo(toId(l))}
                className="text-white/80 text-sm uppercase tracking-widest text-left hover:text-white"
              >
                {l}
              </button>
            ))}

            <a
              href="#contact"
              className="mt-2 px-4 py-2 text-center bg-white text-[#0B1B2A] rounded-full font-semibold"
            >
              Consultation
            </a>
          </div>
        )}

      </div>
    </nav>
  );
}