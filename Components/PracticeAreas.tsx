"use client";

import Image from "next/image";
import { useState } from "react";

import img1 from "../assets/10.jpg";
import img2 from "../assets/12.jpg";
import img3 from "../assets/13.jpg";
import img4 from "../assets/14.jpg";

import SectionTitle from "./SectionTitle";

const tags = [
  "Corporate Law",
  "Mergers & Acquisitions",
  "Estate & Tax Planning",
  "Emerging Companies & Venture Capital",
  "Employment Law",
  "Lower Middle-Market M&A",
  "Entity Structuring & Tax Architecture",
  "Private Deal Structuring",
  "Dispute Prevention",
  "High-Value Contract Negotiation",
  "Outside General Counsel",
];

const areas = [
  {
    num: "01",
    title: "Business Acquisitions",
    desc: "Buying or selling a business requires careful structuring. The firm advises buyers and sellers in asset purchases, stock purchases, and negotiated transactions — providing crucial guidance on pre-deal structuring and diligent insight on available tax-advantaged elections, including IRC Section 338(h)(10) and IRC Section 1202 Qualified Small Business Stock.",
    img: img1,
  },
  {
    num: "02",
    title: "Entity Structuring",
    desc: "Proper entity selection may reduce tax exposure, help clarify ownership rights, and protect business continuity. Sam frequently guides founders and operators in structuring and negotiating complex business transactions, with significant experience in highly complex and innovative structuring strategies.",
    img: img2,
  },
  {
    num: "03",
    title: "Ownership & Governance",
    desc: "The firm drafts complex operating agreements and shareholder arrangements designed to prevent disputes and align incentives — ensuring long-term stability and clarity of authority across your organization.",
    img: img3,
  },
  {
    num: "04",
    title: "Outside General Counsel",
    desc: "Sam served as General Counsel from 2017 to 2022 at a rapidly expanding business — handling state and federal regulatory issues, business expansion, data privacy, litigation defense, labor and employment matters, and complex commercial contracts. This broad experience allows him to serve as a trusted outside GC for growing companies.",
    img: img4,
  },
];

export default function PracticeAreas() {
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <section
      id="practice-areas"
      className="w-full bg-[#F8F7F3] py-24 md:py-32 text-[#1A1A1A]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-14 lg:px-20">

        <SectionTitle title="Practice Areas" sectionId="practice-areas" />

        {/* Summary */}
        <p className="text-[#6B6561] leading-relaxed max-w-3xl mt-4 mb-10 text-sm md:text-base">
          Samuel is particularly known for identifying structural advantages in transactions often missed
          by traditional counsel — whether in purchase price allocation, lien priority strategy, or entity design.
          His work reflects a deep understanding of how legal structure, tax treatment, and cash flow mechanics interact.
        </p>

        {/* Practice area tags */}
        <div className="flex flex-wrap gap-2 mb-16">
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-4 py-1.5 text-xs tracking-wide border border-[#C8C6C0] text-[#6B6561] rounded-full hover:border-[#B8963E] hover:text-[#B8963E] transition cursor-default"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Detailed areas */}
        <div className="space-y-6">
          {areas.map((a, i) => (
            <div
              key={a.num}
              className="border border-[#E6E4DE] rounded-2xl bg-white overflow-hidden shadow-sm"
            >
              {/* Accordion header */}
              <button
                onClick={() => setExpanded(expanded === i ? null : i)}
                className="w-full flex items-center justify-between px-6 md:px-10 py-6 text-left hover:bg-[#F8F7F3] transition"
              >
                <div className="flex items-center gap-5">
                  <span className="text-[#B8963E] text-sm font-medium tracking-[0.2em]">{a.num}</span>
                  <h3 className="font-serif text-xl md:text-2xl font-semibold text-[#1A1A1A]">
                    {a.title}
                  </h3>
                </div>
                <span className={`text-[#B8963E] text-xl transition-transform duration-300 ${expanded === i ? "rotate-45" : ""}`}>
                  +
                </span>
              </button>

              {/* Expanded content */}
              {expanded === i && (
                <div className="flex flex-col lg:flex-row gap-0 border-t border-[#E6E4DE]">

                  {/* Image */}
                  <div className="relative w-full lg:w-2/5 h-56 lg:h-auto min-h-64 shrink-0">
                    <Image
                      src={a.img}
                      alt={a.title}
                      fill
                      className="object-cover"
                    />
                  </div>

                  {/* Text */}
                  <div className="flex-1 px-6 md:px-10 py-8 flex flex-col justify-center">
                    <div className="w-10 h-0.5 bg-[#B8963E] mb-5" />
                    <p className="text-[#6B6561] leading-relaxed text-sm md:text-base">
                      {a.desc}
                    </p>
                    <a
                      href="#contact"
                      className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#0B2545] hover:text-[#B8963E] transition"
                    >
                      Discuss this area
                      <span className="text-base">→</span>
                    </a>
                  </div>

                </div>
              )}

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
