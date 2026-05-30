"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import React, { useState } from "react";
import {
  Menu,
  X,
  LayoutDashboard,
  Map,
  Briefcase,
  Calendar,
  Play,
  CheckSquare,
  FileText,
  Globe,
  Settings,
  ChevronRight,
} from "lucide-react";

export default function AuthNavbar({ onToggle }: { onToggle?: (isExpanded: boolean) => void }) {
  const pathname = usePathname();
  const [isExpanded, setIsExpanded] = useState(true);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  // highlight active link
  const isActive = (path: string) =>
    pathname === path ? "text-sky-500" : "text-gray-600";

  // The user avatar (default from your uploaded file)
  const avatarUrl = "/mnt/data/61c34580-b20d-403b-91b1-b30ac799ee9a.png";

  const handleToggle = () => {
    const newState = !isExpanded;
    setIsExpanded(newState);
    onToggle?.(newState);
  };

  const navSections = [
    { href: "/services", label: "Services", icon: Briefcase },
    { href: "/projects", label: "Projects", icon: Calendar },
    { href: "/plan", label: "Plan", icon: LayoutDashboard },
    { href: "/videos", label: "Videos", icon: Play },
    { href: "/task", label: "Task", icon: CheckSquare },
    { href: "/reports", label: "Reports", icon: FileText },
    { href: "/orthomosaic", label: "Orthomosaic Map", icon: Globe },
  ];

  return (
    <>
      {/* Mobile Toggle Button */}
      <div className="fixed top-4 left-4 z-50 md:hidden">
        <button
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition text-gray-700"
        >
          {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Overlay for mobile */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Left Sidebar */}
      <aside
        data-expanded={isExpanded}
        className={`fixed left-0 top-0 h-screen bg-white border-r border-gray-200 transition-all duration-300 z-40 flex flex-col overflow-visible ${
          isExpanded ? "w-64" : "w-20"
        } ${isMobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}
      >
        {/* Collapse/Expand Button - Circle at the edge */}
        <button
          onClick={handleToggle}
          className="hidden md:flex absolute -right-4 top-4 w-8 h-8 bg-white border-2 border-gray-300 rounded-full items-center justify-center hover:bg-gray-50 transition z-[9999]"
          title={isExpanded ? "Collapse" : "Expand"}
        >
          <ChevronRight
            size={18}
            className={`text-gray-700 transition-transform ${
              isExpanded ? "rotate-180" : ""
            }`}
          />
        </button>

        {/* Logo & Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          {isExpanded && (
            <Link
              href="/dashboard"
              className="text-2xl font-bold tracking-tight text-gray-900 whitespace-nowrap"
            >
              DronePower
            </Link>
          )}
        </div>

        {/* Navigation Sections */}
        <nav className="flex-1 px-3 py-4 space-y-2 overflow-y-auto">
          {navSections.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setIsMobileOpen(false)}
              className={`flex items-center gap-4 px-4 py-3 rounded-lg transition ${
                isActive(href) === "text-sky-500"
                  ? "bg-sky-50 text-sky-500 font-semibold"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              }`}
              title={!isExpanded ? label : ""}
            >
              <Icon size={20} className="flex-shrink-0" />
              {isExpanded && <span className="text-sm">{label}</span>}
            </Link>
          ))}
        </nav>

        {/* User Avatar at Bottom */}
        <div className="p-4 border-t border-gray-200">
          <Image
            src={avatarUrl}
            width={40}
            height={40}
            alt="User"
            className="rounded-full border border-gray-300 shadow w-10 h-10"
          />
        </div>
      </aside>

      {/* Main content offset */}
      <style jsx>{`
        :root {
          --sidebar-width: ${isExpanded ? "16rem" : "5rem"};
        }
      `}</style>
    </>
  );
}
