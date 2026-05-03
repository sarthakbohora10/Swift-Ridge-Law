import SectionTitle from "./SectionTitle";

const transactionItems = [
  "Pre-transaction restructuring to improve deal outcomes",
  "Identifying and evaluating potential acquisition or merger targets",
  "Alternative growth strategies, including joint ventures and capital raises",
  "Full lifecycle deal support — from diligence through closing and post-closing integration",
  "Sam often closes the acquisition transaction for a new client and continues to represent the client post-closing for corporate counsel needs.",
];

const philosophyItems = [
  "Delivering high-value, outcome-oriented legal advice",
  "Maintaining efficiency without institutional overhead",
  "Building long-term advisory relationships, including recurring or family-office-style engagements",
];

export default function Approach() {
  return (
    <section
      id="approach"
      className="w-full bg-[#F8F7F3] py-24 md:py-32 text-[#1A1A1A]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-14 lg:px-20 space-y-20">

        {/* ── Approach to Transactions ── */}
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-start">

          {/* Left */}
          <div className="md:sticky md:top-32 space-y-6">
            <SectionTitle title="Approach to Transactions" sectionId="approach" />
            <div className="w-12 h-0.5 bg-[#B8963E]" />
            <p className="text-[#6B6561] leading-relaxed text-sm md:text-base">
              Consistent with a modern, strategic M&A philosophy, Sam views transactions not as
              isolated events, but as multi-phase processes requiring planning, positioning, and
              execution.
            </p>
            <p className="text-[#1A1A1A] font-medium text-sm md:text-base">
              He regularly advises clients on:
            </p>
          </div>

          {/* Right — checklist */}
          <ul className="flex flex-col divide-y divide-[#E6E4DE]">
            {transactionItems.map((item, i) => (
              <li key={i} className="flex items-start gap-4 py-5 first:pt-0 last:pb-0 group">
                <span className="mt-1 flex-shrink-0 w-5 h-5 rounded-full border border-[#B8963E] flex items-center justify-center">
                  <span className="w-2 h-2 rounded-full bg-[#B8963E]" />
                </span>
                <p className="text-[#4A4744] text-sm md:text-base leading-relaxed group-hover:text-[#1A1A1A] transition">
                  {item}
                </p>
              </li>
            ))}
          </ul>

        </div>

        {/* ── Engagement Philosophy ── */}
        <div className="bg-[#0B2545] rounded-2xl px-8 md:px-14 py-12 md:py-16 grid md:grid-cols-2 gap-12 items-start">

          {/* Left */}
          <div className="space-y-6">
            <p className="text-[#B8963E] uppercase tracking-[0.3em] text-xs font-medium">
              Philosophy
            </p>
            <h3 className="text-white font-serif text-2xl md:text-3xl font-semibold leading-snug">
              Engagement Philosophy
            </h3>
            <div className="w-12 h-0.5 bg-[#B8963E]" />
            <p className="text-white/60 text-sm md:text-base leading-relaxed">
              Sam operates at a premium but accessible tier for sophisticated transactional
              counsel, with an emphasis on:
            </p>
          </div>

          {/* Right — checklist */}
          <ul className="flex flex-col divide-y divide-white/10 self-center">
            {philosophyItems.map((item, i) => (
              <li key={i} className="flex items-start gap-4 py-5 first:pt-0 last:pb-0">
                <span className="mt-1 flex-shrink-0 w-5 h-5 rounded-full border border-[#B8963E] flex items-center justify-center">
                  <span className="w-2 h-2 rounded-full bg-[#B8963E]" />
                </span>
                <p className="text-white/70 text-sm md:text-base leading-relaxed hover:text-white transition">
                  {item}
                </p>
              </li>
            ))}
          </ul>

        </div>

      </div>
    </section>
  );
}
