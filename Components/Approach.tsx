import Image from "next/image";
import boardRoom from "../assets/image 4.png";
import handshake from "../assets/image 5.png";
import legalDoc from "../assets/image 6.png";

import StrategyIcon from "../assets/app.svg";
import HandsIcon from "../assets/hands.svg";
import ClosingIcon from "../assets/closing.svg";

import SectionTitle from "./SectionTitle";

const phases = [
  {
    icon: StrategyIcon,
    title: "Pre-Deal Strategy",
    desc: "Helping businesses evaluate acquisitions, streamline transactions, and pursue growth through partnerships or joint ventures.",
    img: boardRoom,
  },
  {
    icon: HandsIcon,
    title: "Deal Execution",
    desc: "End-to-end deal support from due diligence and structuring to negotiation and closing.",
    img: handshake,
  },
  {
    icon: ClosingIcon,
    title: "Post-Closing",
    desc: "Ongoing post-closing support to ensure smooth integration, meet immediate legal needs, and maximize value.",
    img: legalDoc,
  },
];

export default function Approach() {
  return (
    <section
      id="approach"
      className="w-full bg-[#0B1B2A] py-24 md:py-32 text-white"
    >
      <div className="w-full max-w-[95%] mx-auto px-6 md:px-14 lg:px-20">

        <SectionTitle title="Approach to Transactions" sectionId="approach" />

        {/* DESCRIPTION */}
        <p className="text-white/60 leading-relaxed text-center max-w-3xl mx-auto mt-6 mb-16 text-sm md:text-base">
          Consistent with a modern, strategic M&A philosophy, transactions are approached not as isolated events,
          but as meticulous multi-phase processes requiring foresight and precision.
        </p>

        {/* TIMELINE STYLE LAYOUT */}
        <div className="space-y-16">

          {phases.map((p, i) => (
            <div
              key={i}
              className={`flex flex-col md:flex-row items-center gap-10 md:gap-16
              ${i % 2 === 1 ? "md:flex-row-reverse" : ""}`}
            >

              {/* IMAGE */}
              <div className="flex-1 relative">
                <div className="relative w-full h-[260px] md:h-[320px] rounded-2xl overflow-hidden border border-white/10">
                  <Image
                    src={p.img}
                    alt={p.title}
                    fill
                    className="object-cover hover:scale-105 transition duration-500"
                  />
                </div>
              </div>

              {/* CONTENT */}
              <div className="flex-1 space-y-4">

                <div className="flex items-center gap-3">
                  <Image src={p.icon} alt={p.title} width={28} height={28} />
                  <span className="text-[#C9A84C] text-sm tracking-widest">
                    0{i + 1}
                  </span>
                </div>

                <h3 className="text-2xl md:text-3xl font-serif font-semibold">
                  {p.title}
                </h3>

                <div className="w-12 h-[2px] bg-[#C9A84C]" />

                <p className="text-white/60 leading-relaxed text-sm md:text-base max-w-xl">
                  {p.desc}
                </p>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}