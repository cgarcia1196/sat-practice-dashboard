// components/layout/Sidebar.tsx
import React from "react";
import Link from "next/link";
import {
  PieChart,
  BookOpen,
  Target,
  Calendar,
  TrendingUp,
  MoreHorizontal,
} from "lucide-react";

import { USER_STATE } from "../../lib/mockData";

// Updated NavItem to handle the route path
const NavItem = ({
  icon: Icon,
  label,
  href,
  active,
}: {
  icon: any;
  label: string;
  href: string;
  active: boolean;
}) => (
  <Link href={href}>
    <div
      className={`flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer transition-colors ${
        active
          ? "bg-blue-50 text-blue-700 font-medium"
          : "text-slate-600 hover:bg-slate-50"
      }`}
    >
      <Icon size={20} />
      <span>{label}</span>
    </div>
  </Link>
);

// --- MODIFIED: Added activeTab prop ---
interface SidebarProps {
  activeTab: "dashboard" | "study" | "practice" | "schedule" | "analytics";
}

export function Sidebar({ activeTab }: SidebarProps) {
  return (
    <aside className="w-64 bg-white border-r border-slate-200 hidden md:flex flex-col p-4 fixed h-full">
      {/* Header and User Profile remain the same */}
      <div className="flex items-center gap-2 px-4 mb-8 mt-2">
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
          S
        </div>
        <span className="text-xl font-bold tracking-tight">SAT Prep</span>
      </div>

      <nav className="space-y-1 flex-1">
        {/* Navigation items use the activeTab prop */}
        <NavItem
          icon={PieChart}
          label="Dashboard"
          href="/"
          active={activeTab === "dashboard"}
        />
        <NavItem
          icon={BookOpen}
          label="Study Plan"
          href="/study"
          active={activeTab === "study"}
        />
        <NavItem
          icon={Target}
          label="Practice Bank"
          href="/practice"
          active={activeTab === "practice"}
        />
        <NavItem
          icon={Calendar}
          label="Exam Schedule"
          href="/schedule"
          active={activeTab === "schedule"}
        />
        <NavItem
          icon={TrendingUp}
          label="Analytics"
          href="/analytics"
          active={activeTab === "analytics"}
        />
      </nav>

      <div className="mt-auto pt-4 border-t border-slate-100">
        <div className="flex items-center gap-3 px-4 py-3">
          <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 font-bold">
            {USER_STATE.name[0]}
          </div>
          <div>
            <p className="text-sm font-medium">{USER_STATE.name}</p>
            <p className="text-xs text-slate-500">Free Plan</p>
          </div>
          <MoreHorizontal size={16} className="ml-auto text-slate-400" />
        </div>
      </div>
    </aside>
  );
}
