"use client";
import { useActiveSection } from "@/hooks/useActiveSection";

interface Props {
  title: string;
  sectionId: string;
  className?: string;
}

export default function SectionTitle({ title, sectionId, className = "" }: Props) {
  const active = useActiveSection();
  const isActive = active === sectionId;

  return (
    <div className="mb-6 md:mb-8 lg:mb-10">
      <h2 className={`font-serif font-bold text-[#1A1A1A] text-2xl md:text-4xl lg:text-5xl ${className}`}>
        {title}
      </h2>
      <div
        className="h-px mt-3 transition-all duration-300"
        style={{
          width: isActive ? 160 : 0,
          opacity: isActive ? 1 : 0,
          backgroundColor: "#B8963E",
        }}
      />
    </div>
  );
}
