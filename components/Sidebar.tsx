"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/", label: "Tổng quan", icon: "▦" },
  { href: "/channels", label: "Kênh social media", icon: "◉" },
  { href: "/posts", label: "Bài đăng", icon: "✎" },
  { href: "/managers", label: "Người quản lý", icon: "👥" },
  { href: "/revenue", label: "Doanh thu", icon: "$" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex md:w-60 flex-col bg-white border-r border-slate-200/70 sticky top-0 h-screen p-4">
      <div className="px-3 py-2 mb-6">
        <span className="text-xl font-bold text-brand">◆ SocialHub</span>
      </div>

      <nav className="flex-1 space-y-1">
        {navItems.map((item) => {
          const active =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                active
                  ? "bg-brand-bg text-brand"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              <span className="w-5 text-center">{item.icon}</span>
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-slate-200/70 pt-4 mt-4">
        <div className="px-3 py-2 text-xs text-slate-400">v0.1.0</div>
      </div>
    </aside>
  );
}
