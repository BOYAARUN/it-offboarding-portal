"use client";

import Link from "next/link";
import {
  LayoutDashboard,
  UserMinus,
  CalendarClock,
  History,
  FileText,
  Settings,
} from "lucide-react";

export default function Sidebar() {
  const menu = [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "New Offboarding", href: "/offboarding", icon: UserMinus },
    { name: "Scheduled Jobs", href: "/scheduled", icon: CalendarClock },
    { name: "History", href: "/history", icon: History },
    { name: "Reports", href: "/reports", icon: FileText },
    { name: "Settings", href: "/settings", icon: Settings },
  ];

  return (
    <aside className="w-64 min-h-screen bg-slate-900 text-white flex flex-col">
      <div className="p-6 border-b border-slate-700">
        <h1 className="text-2xl font-bold text-blue-400">
          OffBoard Pro
        </h1>

        <p className="text-xs text-slate-400 mt-1">
          Developed by boyaarun
        </p>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {menu.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.name}
              href={item.href}
              className="flex items-center gap-3 rounded-lg px-4 py-3 hover:bg-slate-800 transition"
            >
              <Icon size={18} />
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-slate-700 p-4 text-xs text-slate-400">
        Version 1.0.0
      </div>
    </aside>
  );
}