"use client";

import AuthNavbar from "@/components/AuthNavbar";
import { useState } from "react";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <div className="min-h-screen bg-white">
      <AuthNavbar onToggle={setIsExpanded} />
      <main className={`transition-all duration-300 pt-4 ${isExpanded ? "md:ml-64" : "md:ml-20"} ml-20 w-auto`}>
        {children}
      </main>
    </div>
  );
}
