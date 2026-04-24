"use client";

import Image from "next/image";
import { Newsreader } from "next/font/google";
import { Abhaya_Libre } from "next/font/google";

import img1 from "../assets/Business handshake.png";
import img2 from "../assets/Modern board room.png";
import img3 from "../assets/Legal document.png";

import SectionTitle from "./SectionTitle";

const newsreader = Newsreader({ subsets: ["latin"], weight: ["400", "700"] });
const abhaya = Abhaya_Libre({ subsets: ["latin"], weight: ["400", "600", "700"] });

const areas = [
  {
    num: "01",
    title: "Mergers & Acquisitions",
    desc: "Navigating complex exit strategies and strategic consolidations with surgical precision and founder-first advocacy.",
    img: img1,
  },
  {
    num: "02",
    title: "Entity Structuring",
    desc: "Engineering multi-jurisdictional corporate frameworks that provide asset protection and scalable growth foundations.",
    img: img2,
  },
  {
    num: "03",
    title: "Corporate Governance",
    desc: "Defining the internal protocols of authority to ensure long-term stability and compliance in volatile markets.",
    img: img3,
  },
];

export default function PracticeAreas() {
  return (
    <section
      id="practice-areas"
      className="w-full bg-[#0B1B2A] py-24 md:py-32 text-white"
    >
      <div className="w-full max-w-[95%] mx-auto px-6 md:px-14 lg:px-20">

        <SectionTitle title="Practice Areas" sectionId="practice-areas" />

        {/* STACKED LAYOUT (NEW DESIGN) */}
        <div className="mt-16 space-y-10">

          {areas.map((a, i) => (
            <div
              key={a.num}
              className={`flex flex-col md:flex-row items-stretch gap-10 md:gap-16
              ${i % 2 === 1 ? "md:flex-row-reverse" : ""}`}
            >

              {/* TEXT BLOCK */}
              <div className="flex-1 space-y-4">

                <p className="text-[#C9A84C] text-sm tracking-[0.3em]">
                  {a.num}
                </p>

                <h3 className={`${abhaya.className} text-2xl md:text-3xl font-semibold`}>
                  {a.title}
                </h3>

                <div className="w-12 h-[2px] bg-[#C9A84C]" />

                <p className="text-white/70 leading-relaxed text-sm md:text-base max-w-xl">
                  {a.desc}
                </p>

              </div>

              {/* IMAGE BLOCK */}
              <div className="flex-1 relative">

                <div className="relative w-full h-[260px] md:h-[320px] rounded-2xl overflow-hidden border border-white/10">
                  <Image
                    src={a.img}
                    alt={a.title}
                    fill
                    className="object-cover hover:scale-105 transition duration-500"
                  />
                </div>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}