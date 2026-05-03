import Image from "next/image";
import logo from "../assets/logo.png";

const links = ["Home", "Professional Strengths", "Practice Areas", "Approach", "Contact"];
const toId = (l: string) => l.toLowerCase().replace(/\s+/g, "-");

export default function Footer() {
  return (
    <footer className="bg-[#B8963E] text-white border-t border-white/20">

      <div className="max-w-7xl mx-auto px-6 md:px-14 lg:px-20 py-20">
        <div className="grid md:grid-cols-4 gap-12">

          {/* Brand */}
          <div className="md:col-span-2 space-y-6">
            <Image src={logo} alt="Swift Ridge Law" width={145} height={52} className="object-contain" />
            <p className="text-white/80 leading-relaxed max-w-md text-sm">
              Strategic counsel for founders, operators and investors navigating
              sophisticated transactions, growth initiatives and complex legal strategy.
            </p>
            <div className="w-16 h-0.5 bg-white/60" />
          </div>

          {/* Navigation */}
          <div className="space-y-5">
            <h4 className="text-sm tracking-[0.25em] uppercase text-white font-semibold">Navigation</h4>
            <nav className="flex flex-col gap-3">
              {links.map((link) => (
                <a
                  key={link}
                  href={`#${toId(link)}`}
                  className="text-white/70 hover:text-white transition text-sm"
                >
                  {link}
                </a>
              ))}
            </nav>
          </div>

          {/* Office */}
          <div className="space-y-5">
            <h4 className="text-sm tracking-[0.25em] uppercase text-white font-semibold">Headquarters</h4>
            <div className="text-white/70 text-sm leading-loose">
              Swift Ridge Law Group LLC <br />
              1500 N Grant St #8096 <br />
              Denver, CO 80203
            </div>
          </div>

        </div>
      </div>

      <div className="border-t border-white/20">
        <div className="max-w-7xl mx-auto px-6 md:px-14 lg:px-20 py-6 flex flex-col md:flex-row gap-4 md:gap-0 items-center justify-between">
          <p className="text-xs text-white/60">© 2024 Swift Ridge Law Group LLC. All rights reserved.</p>
          <div className="flex gap-8 text-xs">
            <a href="#" className="text-white/70 hover:text-white transition">Attorney Advertising</a>
            <a href="#" className="text-white/70 hover:text-white transition">Privacy Policy</a>
          </div>
        </div>
      </div>

    </footer>
  );
}
