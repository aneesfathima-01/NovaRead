"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Accessibility, BarChart3, BookOpen, FileText, HelpCircle, Home, Settings, Shield, UserRound } from "lucide-react";
import clsx from "clsx";
import { useReaderStore } from "@/store/useReaderStore";

const nav = [
  { href: "/dashboard", label: "Dashboard", icon: Home },
  { href: "/reader/sample", label: "Reader", icon: BookOpen },
  { href: "/dashboard#files", label: "Files", icon: FileText },
  { href: "/settings", label: "Settings", icon: Settings },
  { href: "/profile", label: "Profile", icon: UserRound },
  { href: "/admin", label: "Admin", icon: Shield },
  { href: "/help", label: "Help", icon: HelpCircle }
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const dyslexiaMode = useReaderStore((state) => state.mode === "Dyslexia");
  const setMode = useReaderStore((state) => state.setMode);

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,#123b7a_0,#070813_36%,#05060d_100%)]">
      <aside className="fixed inset-x-3 bottom-3 z-30 flex items-center justify-between rounded-lg border border-white/12 bg-ink/85 p-2 shadow-soft backdrop-blur-xl md:inset-y-4 md:left-4 md:right-auto md:w-72 md:flex-col md:items-stretch md:p-4">
        <Link href="/" className="hidden text-2xl font-extrabold tracking-normal text-white md:block">NovaRead</Link>
        <nav className="flex w-full justify-between gap-1 md:mt-8 md:flex-col md:justify-start md:gap-2">
          {nav.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href || (item.href.includes("reader") && pathname.startsWith("/reader"));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={clsx(
                  "flex min-h-11 items-center justify-center gap-3 rounded-md px-3 text-sm text-white/72 transition hover:bg-white/10 hover:text-white md:justify-start",
                  active && "bg-white/14 text-white shadow-glow"
                )}
                aria-label={item.label}
              >
                <Icon size={19} />
                <span className="hidden md:inline">{item.label}</span>
              </Link>
            );
          })}
        </nav>
        <button
          type="button"
          onClick={() => setMode(dyslexiaMode ? "Light" : "Dyslexia")}
          className="hidden items-center gap-2 rounded-lg border border-white/10 bg-white/7 px-4 py-3 text-sm text-white/80 transition hover:border-cyan hover:text-white md:inline-flex"
        >
          <Accessibility size={18} />
          {dyslexiaMode ? "Dyslexia mode" : "Enable dyslexia mode"}
        </button>
        <div className="hidden rounded-lg border border-cyan/20 bg-cyan/10 p-4 text-sm text-cyan md:block">
          AI usage: 72% monthly plan
        </div>
      </aside>
      <section className="px-4 pb-24 pt-4 md:ml-80 md:px-8 md:py-8">{children}</section>
    </main>
  );
}
