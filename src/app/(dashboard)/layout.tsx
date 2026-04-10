'use client';

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/lib/auth/AuthProvider";
import {
  LayoutDashboard,
  List,
  Activity,
  Mic,
  Trophy,
  LogOut,
  UserCircle,
  Code,
  ChevronLeft,
  Menu,
} from "lucide-react";

const navItems = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Overview" },
  { href: "/problems", icon: List, label: "Problems" },
  { href: "/interview", icon: Mic, label: "Mock Interview" },
  { href: "/analytics", icon: Activity, label: "Analytics" },
  { href: "/leaderboard", icon: Trophy, label: "Leaderboard" },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, signOut } = useAuth();
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 flex">
      {/* Sidebar */}
      <aside
        className={`${
          collapsed ? "w-18" : "w-64"
        } border-r border-slate-800 bg-slate-900/50 p-4 flex flex-col transition-all duration-300 hidden md:flex relative`}
      >
        {/* Logo */}
        <div className={`flex items-center gap-2 px-2 mb-8 ${collapsed ? "justify-center" : ""}`}>
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-indigo-500 to-indigo-700 flex items-center justify-center flex-shrink-0">
            <Code size={18} className="text-white" />
          </div>
          {!collapsed && <span className="font-bold text-xl">MockAI</span>}
        </div>

        {/* Collapse button */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="absolute -right-3 top-16 w-6 h-6 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-700 transition-colors z-10"
        >
          <ChevronLeft size={14} className={`transition-transform ${collapsed ? "rotate-180" : ""}`} />
        </button>

        <nav className="flex-1 space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all group ${
                  isActive
                    ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/20"
                    : "text-slate-400 hover:text-white hover:bg-slate-800"
                } ${collapsed ? "justify-center" : ""}`}
                title={collapsed ? item.label : undefined}
              >
                <item.icon size={20} className="flex-shrink-0" />
                {!collapsed && <span className="font-medium text-sm">{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        {/* User section */}
        <div className="border-t border-slate-800 pt-4 mt-auto space-y-1">
          <div
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-400 ${
              collapsed ? "justify-center" : ""
            }`}
          >
            {user?.user_metadata?.avatar_url ? (
              <img
                src={user.user_metadata.avatar_url}
                alt="avatar"
                className="w-7 h-7 rounded-full flex-shrink-0"
              />
            ) : (
              <UserCircle size={20} className="flex-shrink-0" />
            )}
            {!collapsed && (
              <div className="min-w-0">
                <div className="text-sm font-medium text-slate-200 truncate">
                  {user?.user_metadata?.full_name || "Developer"}
                </div>
                <div className="text-xs text-slate-500 truncate">
                  {user?.email || "user@example.com"}
                </div>
              </div>
            )}
          </div>
          <button
            onClick={signOut}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition-colors w-full ${
              collapsed ? "justify-center" : ""
            }`}
            title="Sign Out"
          >
            <LogOut size={20} className="flex-shrink-0" />
            {!collapsed && <span className="font-medium text-sm">Sign Out</span>}
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
