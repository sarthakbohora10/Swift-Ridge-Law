import SectionTitle from "./SectionTitle";

const palette = [
  {
    name: "Foundational Black",
    hex: "#1A1A1A",
    role: "Primary headings and high-emphasis text",
    className: "bg-[#1A1A1A]",
    textClassName: "text-white",
  },
  {
    name: "Strategic Navy",
    hex: "#0B2545",
    role: "Formal contrast blocks and focused accents",
    className: "bg-[#0B2545]",
    textClassName: "text-white",
  },
  {
    name: "Signature Gold",
    hex: "#B8963E",
    role: "Calls to action, rules, and premium emphasis",
    className: "bg-[#B8963E]",
    textClassName: "text-white",
  },
  {
    name: "Warm Ivory",
    hex: "#F8F7F3",
    role: "Section backgrounds and quiet surfaces",
    className: "bg-[#F8F7F3]",
    textClassName: "text-[#1A1A1A]",
  },
  {
    name: "Muted Stone",
    hex: "#6B6561",
    role: "Body copy and secondary legal context",
    className: "bg-[#6B6561]",
    textClassName: "text-white",
  },
  {
    name: "Soft Border",
    hex: "#E6E4DE",
    role: "Dividers, form lines, and subtle structure",
    className: "bg-[#E6E4DE]",
    textClassName: "text-[#1A1A1A]",
  },
];

const combinations = [
  {
    title: "Executive Contrast",
    description: "Navy, ivory, and gold for formal sections with strong hierarchy.",
    swatches: ["bg-[#0B2545]", "bg-[#F8F7F3]", "bg-[#B8963E]"],
  },
  {
    title: "Editorial Clarity",
    description: "Black, stone, and soft borders for readable long-form content.",
    swatches: ["bg-[#1A1A1A]", "bg-[#6B6561]", "bg-[#E6E4DE]"],
  },
  {
    title: "Consultation Focus",
    description: "Gold actions supported by warm backgrounds and crisp text.",
    swatches: ["bg-[#B8963E]", "bg-[#F8F7F3]", "bg-[#1A1A1A]"],
  },
];

export default function ColorPalette() {
  return (
    <section
      id="color-palette"
      className="w-full bg-white py-24 md:py-32 text-[#1A1A1A]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-14 lg:px-20">
        <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-14 lg:gap-20 items-start">
          <div className="lg:sticky lg:top-32">
            <p className="text-[#B8963E] uppercase tracking-[0.3em] text-sm font-medium mb-4">
              Brand System
            </p>
            <SectionTitle title="Color Palette" sectionId="color-palette" />
            <div className="w-12 h-0.5 bg-[#B8963E] mb-8" />
            <p className="text-[#6B6561] leading-relaxed max-w-md text-sm md:text-base">
              A restrained legal palette built around trust, discretion, and premium transactional counsel.
            </p>
          </div>

          <div className="space-y-10">
            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {palette.map((color) => (
                <div
                  key={color.hex}
                  className="border border-[#E6E4DE] rounded-lg overflow-hidden bg-white"
                >
                  <div className={`h-32 ${color.className} ${color.textClassName} p-5 flex flex-col justify-between`}>
                    <span className="text-xs uppercase tracking-[0.18em] font-semibold">
                      {color.name}
                    </span>
                    <span className="font-mono text-sm tracking-normal">{color.hex}</span>
                  </div>
                  <div className="p-5">
                    <p className="text-[#6B6561] text-sm leading-relaxed">
                      {color.role}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid md:grid-cols-3 gap-5">
              {combinations.map((combo) => (
                <div
                  key={combo.title}
                  className="border border-[#E6E4DE] rounded-lg p-5 bg-[#F8F7F3]"
                >
                  <div className="flex h-2 rounded-full overflow-hidden mb-6">
                    {combo.swatches.map((swatch, index) => (
                      <span key={`${combo.title}-${index}`} className={`flex-1 ${swatch}`} />
                    ))}
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-[#1A1A1A] mb-2">
                    {combo.title}
                  </h3>
                  <p className="text-[#6B6561] text-sm leading-relaxed">
                    {combo.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
