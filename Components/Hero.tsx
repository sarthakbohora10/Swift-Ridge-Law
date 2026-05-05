import Image from "next/image";
import Lady from "../assets/law.png";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
    >

      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src={Lady}
          alt="Swift Ridge"
          fill
          priority
          className="object-cover object-center"
        />
      </div>

      {/* Light gradient overlay — white fades in from left, transparent on right */}
      <div className="absolute inset-0 bg-linear-to-r from-white/95 via-white/75 to-white/20" />

      {/* Bottom fade to white for seamless section transition */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-linear-to-t from-white to-transparent" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-14 lg:px-20 pt-32">
        <div className="max-w-2xl">

          <p className="text-[#B8963E] uppercase tracking-[0.35em] text-xs md:text-sm mb-4 font-medium">
            Swift Ridge Law · Strategic Counsel
          </p>

          <h1 className="text-[#1A1A1A] text-4xl sm:text-5xl md:text-[3.25rem] lg:text-[3.75rem] font-serif leading-[1.05] font-semibold">
           STRATEGIC COUNSEL FOR
            <br />
            FOUNDERS, OPERATORS AND INVESTORS
          </h1>

          <div className="w-16 h-0.5 bg-[#B8963E] mt-6 mb-6" />

          <p className="text-[#6B6561] text-sm md:text-base leading-relaxed max-w-lg">
            We provide founders, operators and investors with direct and expert
            legal counsel so you can resolve complex matters early and effectively.
          </p>

          <div className="mt-6 flex flex-col sm:flex-row gap-4">
            <a
              href="#practice-areas"
              className="px-8 py-4 rounded-full bg-[#B8963E] text-white font-semibold hover:bg-[#a07e32] transition text-center text-sm tracking-wide uppercase"
            >
              See Services
            </a>
            <a
              href="#contact"
              className="px-8 py-4 rounded-full border border-[#0B2545] text-[#0B2545] hover:bg-[#0B2545] hover:text-white transition text-center text-sm tracking-wide uppercase"
            >
              Start Consultation
            </a>
          </div>

        </div>
      </div>

    </section>
  );
}
