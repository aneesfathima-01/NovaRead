"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Search, Star, UploadCloud } from "lucide-react";
import { AiAssistantPanel } from "@/components/AiAssistantPanel";
import { AppShell } from "@/components/AppShell";
import { UploadDropzone } from "@/components/UploadDropzone";
import { dashboardStats, documents, tools } from "@/lib/data";

export default function DashboardPage() {
  const [query, setQuery] = useState("");
  const filteredDocuments = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) {
      return documents;
    }

    return documents.filter((doc) => [doc.title, doc.type, doc.tag].join(" ").toLowerCase().includes(normalized));
  }, [query]);

  return (
    <AppShell>
      <div className="mx-auto max-w-7xl">
        <section className="grid gap-5 lg:grid-cols-[1fr_360px]">
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-lg p-6 shadow-soft">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm text-cyan">Welcome back</p>
                <h1 className="mt-2 text-4xl font-extrabold">Your reading workspace is ready.</h1>
              </div>
              <a href="#upload" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-white px-5 font-semibold text-ink">
                <UploadCloud size={18} /> Quick upload
              </a>
            </div>
            <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {dashboardStats.map((stat) => (
                <div key={stat.label} className="rounded-lg border border-white/12 bg-white/8 p-4">
                  <p className="text-sm text-white/58">{stat.label}</p>
                  <p className="mt-2 text-2xl font-bold">{stat.value}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <AiAssistantPanel seedText="Accessible reading tools should reduce friction, preserve focus, and help readers understand documents faster." />
        </section>

        <section className="mt-6 grid gap-5 lg:grid-cols-[1fr_340px]">
          <div id="files" className="glass rounded-lg p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <h2 className="text-2xl font-bold">Recent files</h2>
              <label className="flex min-h-11 items-center gap-2 rounded-md border border-white/12 px-3 text-sm text-white/70">
                <Search size={17} />
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  className="w-full bg-transparent outline-none placeholder:text-white/45"
                  placeholder="Search documents, OCR, notes"
                />
              </label>
            </div>
            <div className="mt-5 grid gap-3">
              {filteredDocuments.map((doc) => (
                <Link key={doc.id} href={`/reader/${doc.id}`} className="rounded-lg border border-white/10 bg-white/7 p-4 transition hover:bg-white/12">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-bold">{doc.title}</p>
                      <p className="mt-1 text-sm text-white/58">{doc.type} · {doc.tag}</p>
                    </div>
                    {doc.favorite && <Star size={18} className="fill-cyan text-cyan" />}
                  </div>
                  <div className="mt-4 h-2 rounded-full bg-white/10">
                    <div className="h-2 rounded-full bg-cyan" style={{ width: `${doc.progress}%` }} />
                  </div>
                </Link>
              ))}
              {filteredDocuments.length === 0 && (
                <div className="rounded-lg border border-white/10 bg-white/7 p-5 text-sm text-white/62">No matching documents yet.</div>
              )}
            </div>
          </div>

          <div className="space-y-5">
            <div id="upload">
              <UploadDropzone />
            </div>
            <div className="glass rounded-lg p-5">
              <h2 className="text-xl font-bold">Quick tools</h2>
              <div className="mt-4 grid grid-cols-3 gap-2">
                {tools.map((tool) => {
                  const Icon = tool.icon;
                  return (
                    <button key={tool.label} title={tool.label} className="flex aspect-square items-center justify-center rounded-md border border-white/10 bg-white/8 hover:bg-white/14">
                      <Icon size={20} />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
