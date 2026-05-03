import Image from "next/image";
import profile from "../assets/lawyer.png";

const credentials = [
  { year: "2014", label: "J.D.", school: "Loyola University Chicago School of Law" },
  { year: "2009", label: "B.S. Economics", school: "University of Mary Washington · NCAA Men's Soccer" },
  { year: "2015", label: "Colorado Bar", school: "Admitted to Practice" },
];

const strengths = [
  "A strategic problem-solver with strong business judgment",
  "A clear and highly effective communicator, both in writing and negotiation",
  "Adaptable and client-focused, able to work across industries and personalities",
  "A natural leader known for being pragmatic, patient, and solutions-oriented",
];

export default function About() {
  return (
    <section id="about" className="w-full bg-white py-24 md:py-32 text-[#1A1A1A]">
      <div className="max-w-7xl mx-auto px-6 md:px-14 lg:px-20">

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">

          {/* ── LEFT CONTENT ── */}
          <div className="space-y-8">

            <p className="text-sm tracking-[0.35em] text-[#B8963E] uppercase font-medium">
              About
            </p>

            <div>
              <h2 className="text-4xl md:text-5xl font-serif font-semibold text-[#1A1A1A] leading-tight">
                Samuel Shaefer
              </h2>
              <p className="mt-2 text-[#6B6561] text-base tracking-wide">
                Transactional Attorney · Colorado
              </p>
            </div>

            <div className="w-16 h-0.5 bg-[#B8963E]" />

            <p className="text-[#6B6561] leading-relaxed">
              Samuel is a Colorado-based transactional attorney advising founders, operators, and investors
              on complex business and tax-driven transactions, with deep experience in structuring growth,
              acquisitions, and strategic deals.
            </p>

            <p className="text-[#6B6561] leading-relaxed text-sm">
              Before entering the legal profession, Sam worked as a ski coach and instructor in
              Beaver Creek and Vail, Colorado, and Mount Perisher, Australia — an experience that
              reflects the same adaptability and interpersonal skill that define his practice today.
            </p>

            {/* Education credentials */}
            <div className="space-y-3 pt-2">
              <p className="text-xs tracking-[0.3em] uppercase text-[#B8963E] font-medium">
                Education &amp; Credentials
              </p>
              {credentials.map((c) => (
                <div key={c.year} className="flex items-start gap-4 py-3 border-b border-[#E6E4DE] last:border-0">
                  <span className="text-[#B8963E] font-semibold text-sm w-10 shrink-0">{c.year}</span>
                  <div>
                    <p className="text-[#1A1A1A] font-semibold text-sm">{c.label}</p>
                    <p className="text-[#6B6561] text-xs mt-0.5">{c.school}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Strengths bullet points */}
            <div className="pt-2">
              <p className="text-xs tracking-[0.3em] uppercase text-[#B8963E] font-medium mb-4">
                Clients &amp; Colleagues Describe Sam As
              </p>
              <ul className="space-y-3">
                {strengths.map((s) => (
                  <li key={s} className="flex items-start gap-3">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#B8963E] shrink-0" />
                    <p className="text-[#6B6561] text-sm leading-relaxed">{s}</p>
                  </li>
                ))}
              </ul>
            </div>

          </div>

          {/* ── RIGHT IMAGE ── */}
          <div className="relative lg:sticky lg:top-28">

            <div className="relative w-full h-130 md:h-150 rounded-2xl overflow-hidden border border-[#E6E4DE] shadow-xl">
              <Image
                src={profile}
                alt="Samuel Shaefer — Transactional Attorney"
                fill
                className="object-cover object-top hover:scale-105 transition duration-700"
              />
            </div>

            {/* Credential badge */}
            <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-sm border border-[#E6E4DE] rounded-xl px-5 py-4 shadow-lg">
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#B8963E] font-medium mb-1">
                Admitted · Colorado Bar 2015
              </p>
              <p className="text-[#1A1A1A] font-serif text-sm font-semibold">
                Loyola University Chicago School of Law
              </p>
            </div>

            {/* subtle gold glow */}
            <div className="absolute -z-10 -bottom-6 -right-6 w-64 h-64 bg-[#B8963E] blur-[100px] opacity-10 rounded-full" />
          </div>

        </div>
      </div>
    </section>
  );
}
