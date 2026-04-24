import Image from "next/image";
import Lady from "../assets/sr.png";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
    >

      {/* Full Background Image */}
      <div className="absolute inset-0">
        <Image
          src={Lady}
          alt="Swift Ridge"
          fill
          priority
          className="object-cover object-center"
        />
      </div>

      {/* Dark luxury overlay */}
      <div className="absolute inset-0 bg-[#081521]/70" />

      {/* Gold gradient glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#081521]/90 via-transparent to-[#081521]/70" />

      {/* Optional vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-[95%] mx-auto px-6 md:px-14 lg:px-20">

        <div className="max-w-3xl">

          <p className="text-[#C9A84C] uppercase tracking-[0.35em] text-sm mb-6">
            Legal Excellence · Strategic Thinking
          </p>

          <h1 className="text-white text-5xl md:text-7xl font-serif leading-tight font-semibold">
            Strategic Legal Counsel
            <br />
            for Modern Businesses
          </h1>

          <div className="w-20 h-[2px] bg-[#C9A84C] mt-8 mb-8" />

          <p className="text-white/75 text-base md:text-lg leading-relaxed max-w-xl">
            We help founders, operators and investors navigate
            sophisticated transactions, business structuring and
            corporate governance with precision.
          </p>

          <div className="mt-12 flex flex-col sm:flex-row gap-5">

            <a
              href="#practice-areas"
              className="
                px-8 py-4 rounded-full
                bg-white text-[#081521]
                font-semibold
                hover:scale-105 transition
              "
            >
              Explore Services
            </a>

            <a
              href="#contact"
              className="
                px-8 py-4 rounded-full
                border border-[#C9A84C]
                text-white
                hover:bg-white/10
                transition
              "
            >
              Start Consultation
            </a>

          </div>

        </div>

      </div>

      {/* bottom line */}
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-white/10" />

    </section>
  );
}