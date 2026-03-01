"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const nav = [
  { href: "/dashboard", label: "Dashboard", icon: "◉" },
  { href: "/orders", label: "Orders", icon: "◎" },
  { href: "/transactions", label: "Transactions", icon: "◈" },
  { href: "/settings", label: "Settings", icon: "⚙" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-56 border-r border-portal-border bg-portal-card">
      <div className="flex h-full flex-col">
        <div className="border-b border-portal-border px-6 py-5">
          <Link href="/dashboard" className="text-lg font-semibold text-white">
            Internal Portal
          </Link>
        </div>
        <nav className="flex-1 space-y-0.5 px-3 py-4">
          {nav.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                  isActive
                    ? "bg-portal-accent/20 text-portal-accent"
                    : "text-slate-400 hover:bg-portal-border/50 hover:text-slate-200"
                }`}
              >
                <span className="text-base opacity-80">{item.icon}</span>
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="border-t border-portal-border px-4 py-3">
          <Link
            href="/logout"
            className="block rounded-lg px-3 py-2 text-sm text-slate-400 hover:bg-portal-border/50 hover:text-slate-200"
          >
            Sign out
          </Link>
        </div>
      </div>
    </aside>
  );
}
