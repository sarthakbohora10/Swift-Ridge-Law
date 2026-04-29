import Image from "next/image";
import profile from "../assets/lawyer.png";

export default function About() {
  return (
    <section id="about" className="w-full bg-[#0B1B2A] py-24 md:py-32npm r text-white">

      <div className="max-w-[94%] mx-auto px-6 md:px-12 lg:px-16">

        <div className="grid md:grid-cols-2 gap-24 items-center">

          {/* LEFT CONTENT */}
          <div className="space-y-8">

            <p className="text-sm tracking-[0.35em] text-[#C9A84C] uppercase">
              About
            </p>

            <h2 className="text-3xl md:text-5xl font-serif leading-tight font-semibold">
              Strategic Legal Counsel for Modern Business
            </h2>

            <div className="w-16 h-[2px] bg-[#C9A84C]" />

            <p className="text-white/70 leading-relaxed">
              Samuel is a Colorado-based transactional attorney advising founders, operators, and investors on complex business and tax-driven transactions, with deep experience in structuring growth, acquisitions, and strategic deals.
            </p>

            {/* 3 CORE PILLARS */}
            <div className="space-y-6 pt-6">

              {/* 01 */}
              <div>
                <p className="text-[#C9A84C] text-sm tracking-widest mb-1">01</p>
                <h3 className="text-lg font-semibold">Transactional Expertise</h3>
                <p className="text-white/60 text-sm leading-relaxed mt-1">
                  Extensive capability in managing high-value buy-side and sell-side M&A, private deal structuring, and complex commercial execution.
                </p>
              </div>

              {/* 02 */}
              <div>
                <p className="text-[#C9A84C] text-sm tracking-widest mb-1">02</p>
                <h3 className="text-lg font-semibold">Operator Mindset</h3>
                <p className="text-white/60 text-sm leading-relaxed mt-1">
                  Former General Counsel experience allows for strategic, pragmatic, and commercially grounded legal advice tailored to business reality.
                </p>
              </div>

              {/* 03 */}
              <div>
                <p className="text-[#C9A84C] text-sm tracking-widest mb-1">03</p>
                <h3 className="text-lg font-semibold">Tax-Aware Structuring</h3>
                <p className="text-white/60 text-sm leading-relaxed mt-1">
                  Identifying structural advantages often missed by traditional counsel, ensuring optimal interaction between legal frameworks and tax treatment.
                </p>
              </div>

            </div>

          </div>

          {/* RIGHT IMAGE */}
          <div className="relative">

            <div className="relative w-full h-[550px] rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
              <Image
                src={profile}
                alt="Profile"
                fill
                className="object-cover hover:scale-105 transition duration-500"
              />
            </div>

            {/* gold glow */}
            <div className="absolute -z-10 top-10 right-10 w-[350px] h-[350px] bg-[#C9A84C] blur-[150px] opacity-20 rounded-full" />

          </div>

        </div>

      </div>

    </section>
  );
}