import Image from "next/image";
import logo from "../assets/logo.png";

const links = [
  "Home",
  "Professional Strengths",
  "Practice Areas",
  "Approach",
  "Contact",
];

const toId = (l:string)=>
  l.toLowerCase().replace(/\s+/g,"-");

export default function Footer() {
  return (
    <footer className="bg-[#081521] text-white border-t border-white/10">

      {/* MAIN FOOTER */}
      <div className="w-full max-w-[95%] mx-auto px-6 md:px-14 lg:px-20 py-24">

        <div className="grid md:grid-cols-4 gap-14">

          {/* Brand */}
          <div className="md:col-span-2 space-y-6">

            <Image
              src={logo}
              alt="Swift Ridge Law"
              width={145}
              height={52}
              className="object-contain"
            />

            <p className="text-white/70 leading-relaxed max-w-md text-sm md:text-base">
              Strategic counsel for founders, operators and investors navigating
              sophisticated transactions, growth initiatives and complex legal strategy.
            </p>

            <div className="w-16 h-[2px] bg-[#C9A84C]" />

          </div>


          {/* Navigation */}
          <div className="space-y-5">

            <h4 className="text-sm tracking-[0.25em] uppercase text-[#C9A84C]">
              Navigation
            </h4>

            <nav className="flex flex-col gap-4">
              {links.map((link)=>(
                <a
                  key={link}
                  href={`#${toId(link)}`}
                  className="text-white/65 hover:text-white transition text-sm"
                >
                  {link}
                </a>
              ))}
            </nav>

          </div>


          {/* Office */}
          <div className="space-y-5">

            <h4 className="text-sm tracking-[0.25em] uppercase text-[#C9A84C]">
              Headquarters
            </h4>

            <div className="text-white/65 text-sm leading-loose">
              Swift Ridge Law Group LLC <br/>
              1500 N Grant St #8096 <br/>
              Denver, CO 80203
            </div>

          </div>

        </div>

      </div>


      {/* LOWER BAR */}
      <div className="border-t border-white/10">

        <div className="w-full max-w-[95%] mx-auto px-6 md:px-14 lg:px-20 py-6
                        flex flex-col md:flex-row gap-5 md:gap-0
                        items-center justify-between">

          <p className="text-xs text-white/40">
            © 2024 Swift Ridge Law Group LLC. All rights reserved.
          </p>

          <div className="flex gap-8 text-xs tracking-wide">
            <a
              href="#"
              className="text-[#C9A84C] hover:text-white transition"
            >
              Attorney Advertising
            </a>

            <a
              href="#"
              className="text-[#C9A84C] hover:text-white transition"
            >
              Privacy Policy
            </a>
          </div>

        </div>

      </div>

    </footer>
  );
}