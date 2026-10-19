// app/(dashboard)/layout.tsx
import React, { Suspense } from "react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#050507] text-zinc-400 flex items-center justify-center text-xs font-mono uppercase tracking-widest">
          Loading MISO Operations Hub...
        </div>
      }
    >
      <div className="min-h-screen bg-[#050507] text-white">{children}</div>
    </Suspense>
  );
}
