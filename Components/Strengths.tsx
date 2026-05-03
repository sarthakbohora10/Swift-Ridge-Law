import SectionTitle from "./SectionTitle";

const items = [
  {
    title: "Strategic Problem-Solver",
    desc: "A strategic problem-solver with strong business judgment — designing legal frameworks that protect long-term value while facilitating immediate transactional success.",
  },
  {
    title: "Highly Effective Communicator",
    desc: "A clear and highly effective communicator, both in writing and negotiation — distilling complex legal and tax matters into actionable business intelligence.",
  },
  {
    title: "Adaptable & Client-Focused",
    desc: "Adaptable and client-focused, able to work across industries and personalities — pivoting strategies in real-time as market conditions or deal structures evolve.",
  },
  {
    title: "Natural Leader",
    desc: "A natural leader known for being pragmatic, patient, and solutions-oriented — guiding business owners through significant transitions with calm authority.",
  },
];

export default function Strengths() {
  return (
    <section
      id="professional-strengths"
      className="w-full bg-[#F8F7F3] py-24 md:py-32 text-[#1A1A1A]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-14 lg:px-20">

        <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-start">

          {/* Left — sticky intro */}
          <div className="md:sticky md:top-32">
            <SectionTitle title="Professional Strengths" sectionId="professional-strengths" />
            <div className="w-12 h-0.5 bg-[#B8963E] mt-6 mb-8" />
            <p className="text-[#6B6561] text-base md:text-lg leading-relaxed">
              Clients and colleagues consistently describe Sam as:
            </p>
          </div>

          {/* Right — numbered list */}
          <div className="flex flex-col divide-y divide-[#E6E4DE]">
            {items.map((item, i) => (
              <div key={i} className="group py-8 first:pt-0 last:pb-0">
                <div className="flex items-start gap-6">
                  <span className="text-[#B8963E] text-4xl font-serif font-semibold leading-none mt-1 select-none">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-[#1A1A1A] text-lg font-semibold mb-2 group-hover:text-[#B8963E] transition">
                      {item.title}
                    </h3>
                    <p className="text-[#6B6561] text-sm leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
