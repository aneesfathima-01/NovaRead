"use client";

import Link from "next/link";
import { Accessibility } from "lucide-react";
import { useReaderStore } from "@/store/useReaderStore";

export function TopNav() {
  const dyslexiaMode = useReaderStore((state) => state.mode === "Dyslexia");
  const setMode = useReaderStore((state) => state.setMode);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-ink/70 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-xl font-extrabold text-white">NovaRead</Link>
        <div className="hidden items-center gap-6 text-sm text-white/72 md:flex">
          <Link href="/about">About</Link>
          <Link href="/pricing">Pricing</Link>
          <Link href="/help">Help</Link>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMode(dyslexiaMode ? "Light" : "Dyslexia")}
            className="hidden items-center gap-2 rounded-md border border-white/10 bg-white/10 px-3 py-2 text-sm text-white/80 transition hover:border-cyan hover:text-white md:inline-flex"
          >
            <Accessibility size={16} />
            {dyslexiaMode ? "Dyslexia On" : "Dyslexia Off"}
          </button>
          <Link href="/auth/login" className="rounded-md px-4 py-2 text-sm text-white/80 hover:bg-white/10">Login</Link>
          <Link href="/auth/signup" className="rounded-md bg-white px-4 py-2 text-sm font-semibold text-ink">Start free</Link>
        </div>
      </nav>
    </header>
  );
}
