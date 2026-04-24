"use client";

interface StickyLayoutProps {
  left: React.ReactNode;
  right: React.ReactNode;
}

export default function StickyLayout({ left, right }: StickyLayoutProps) {
  return (
    <>
      {/* Mobile — fixed 472px height, clipped */}
      <div className="flex flex-row md:hidden overflow-hidden" style={{ height: 472 }}>
        <div className="flex-shrink-0" style={{ width: 196, marginLeft: 15 }}>
          {left}
        </div>
        <div className="flex-1 min-w-0 overflow-hidden" style={{ paddingLeft: 12, paddingRight: 12 }}>
          {right}
        </div>
      </div>

      {/* Desktop — sticky sidebar */}
      <div className="hidden md:flex min-h-screen">
        <div className="flex-shrink-0" style={{ width: 400, marginLeft: 30 }}>
          <div className="sticky top-0 h-screen overflow-hidden">
            {left}
          </div>
        </div>
        <div className="flex-1 min-w-0" style={{ paddingLeft: 40, paddingRight: 30 }}>
          {right}
        </div>
      </div>
    </>
  );
}
