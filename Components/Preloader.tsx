"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import logo from "../assets/logo.png";

export default function Preloader() {
  const [fadeOut, setFadeOut] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setFadeOut(true), 2400);
    const t2 = setTimeout(() => setGone(true), 3100);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  if (gone) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0B2545]"
      style={{
        transition: "opacity 0.7s ease",
        opacity: fadeOut ? 0 : 1,
        pointerEvents: fadeOut ? "none" : "all",
      }}
    >
      {/* Logo */}
      <div className="preloader-logo">
        <Image
          src={logo}
          alt="Swift Ridge Law"
          width={180}
          height={65}
          className="object-contain"
          priority
        />
      </div>

      {/* Gold divider line */}
      <div className="preloader-line h-px bg-[#B8963E] mt-7" />

      {/* Tagline */}
      <p className="preloader-tagline mt-5 text-white/50 text-xs tracking-[0.45em] uppercase">
        Strategic Counsel
      </p>
    </div>
  );
}
