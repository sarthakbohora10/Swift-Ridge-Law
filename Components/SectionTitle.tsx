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
      <h2 className={`font-serif font-bold text-[#4A4243] text-[24px] md:text-[38px] lg:text-[57px] ${className}`}>{title}</h2>
      <div
        className="h-[3px] mt-2 transition-all duration-300 hidden md:block"
        style={{ width: isActive ? 160 : 0, opacity: isActive ? 1 : 0, backgroundColor: "#112036" }}
      />
    </div>
  );
}
