import Image, { StaticImageData } from "next/image";
import StrategyIcon from "@/assets/StrategyIcon.svg";
import CommunicatorIcon from "@/assets/CommunicatorIcon.svg";
import AdaptIcon from "@/assets/AdaptIcon.svg";
import LeaderIcon from "@/assets/Container.svg";
import LicenseIcon from "@/assets/tabler_license.svg";

import { Abhaya_Libre } from "next/font/google";
import SectionTitle from "./SectionTitle";

const abhaya = Abhaya_Libre({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

const items = [
  {
    icon: StrategyIcon,
    title: "Strategic",
    desc: "Designing complex legal frameworks that protect long-term value while facilitating immediate transactional success",
  },
  {
    icon: CommunicatorIcon,
    title: "Communicator",
    desc: "Distilling complex tax and legal jargon into actionable business intelligence",
  },
  {
    icon: AdaptIcon,
    title: "Adaptable",
    desc: "Pivoting strategies in real-time as market conditions or deal structures evolve.",
  },
  {
    icon: LeaderIcon,
    title: "Leader",
    desc: "Guiding business owners through significant transitions with calm authority and focused resolve.",
  },
  {
    icon: LicenseIcon,
    title: "Regulatory & Licensing",
    desc: "Advising organizations on compliance, licensing requirements, and approvals.",
  },
];

type StrengthItem = {
  icon: StaticImageData;
  title: string;
  desc: string;
};

function StrengthCard({
  item,
  index,
}: {
  item: StrengthItem;
  index: number;
}) {
  return (
    <div className="group border border-white/10 rounded-2xl bg-white/[0.03] p-8 hover:border-[#C9A84C]/40 transition duration-300">

      <div className="flex items-center justify-between mb-6">
        <Image
          src={item.icon}
          alt={item.title}
          width={34}
          height={34}
          className="group-hover:scale-110 transition"
        />

        <span className="text-[#C9A84C] text-sm tracking-widest">
          0{index + 1}
        </span>
      </div>

      <h3
        className={`${abhaya.className} text-2xl font-semibold mb-4`}
      >
        {item.title}
      </h3>

      <div className="w-10 h-[2px] bg-[#C9A84C] mb-5" />

      <p className="text-white/65 text-sm leading-relaxed">
        {item.desc}
      </p>

    </div>
  );
}

export default function Strengths() {
  return (
    <section
      id="professional-strengths"
      className="w-full bg-[#0B1B2A] py-24 md:py-32 text-white"
    >
      <div className="w-full max-w-[95%] mx-auto px-6 md:px-14 lg:px-20">

        <SectionTitle
          title="Professional Strengths"
          sectionId="professional-strengths"
        />

        <p className="text-white/60 text-center max-w-3xl mx-auto mt-6 mb-16 text-sm md:text-base">
          A combination of legal precision, strategic thinking and
          commercial pragmatism applied across sophisticated transactions.
        </p>

        {/* Desktop */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item, i) => (
            <StrengthCard
              key={i}
              item={item}
              index={i}
            />
          ))}
        </div>

        {/* Mobile */}
        <div className="md:hidden flex flex-col gap-5">
          {items.map((item, i) => (
            <StrengthCard
              key={i}
              item={item}
              index={i}
            />
          ))}
        </div>

      </div>
    </section>
  );
}