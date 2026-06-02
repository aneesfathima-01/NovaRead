"use client";

import { AiAssistantPanel } from "@/components/AiAssistantPanel";
import { AppShell } from "@/components/AppShell";
import { ReaderControls } from "@/components/ReaderControls";
import { sampleText } from "@/lib/data";
import { useReaderStore } from "@/store/useReaderStore";
import { Bot, Download, Languages, MessageSquareText, NotebookPen, Sparkles } from "lucide-react";

const aiActions = [
  { label: "Summarize", icon: Sparkles },
  { label: "Simplify", icon: MessageSquareText },
  { label: "Explain", icon: Bot },
  { label: "Translate", icon: Languages },
  { label: "Study notes", icon: NotebookPen }
];

export default function ReaderPage() {
  const reader = useReaderStore();
  const isComfort = reader.mode === "Eye Comfort" || reader.mode === "Dyslexia";
  const isLight = reader.mode === "Light" || isComfort;

  return (
    <AppShell>
      <div className="mx-auto grid max-w-7xl gap-5 xl:grid-cols-[1fr_360px]">
        <section className={`${isLight ? "bg-comfort text-slate-900" : "glass text-white"} min-h-[calc(100vh-4rem)] rounded-lg p-4 shadow-soft sm:p-8`}>
          <div className="flex flex-col gap-4 border-b border-current/10 pb-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm opacity-65">PDF - Research - 68% complete</p>
              <h1 className="mt-1 text-2xl font-extrabold sm:text-3xl">Neuroinclusive Product Design</h1>
            </div>
            <button className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-current/15 px-4">
              <Download size={17} /> Export
            </button>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {aiActions.map((action) => {
              const Icon = action.icon;
              return (
                <button key={action.label} className="inline-flex min-h-10 items-center gap-2 rounded-md border border-current/15 px-3 text-sm transition hover:bg-current/10">
                  <Icon size={16} /> {action.label}
                </button>
              );
            })}
          </div>

          <article
            className="mx-auto mt-8 transition-all"
            style={{
              maxWidth: reader.paragraphWidth,
              fontFamily: reader.fontFamily,
              fontSize: reader.fontSize,
              letterSpacing: `${reader.letterSpacing}em`,
              wordSpacing: `${reader.wordSpacing}em`,
              lineHeight: reader.lineHeight
            }}
          >
            {sampleText.map((paragraph, index) => (
              <p
                key={paragraph}
                className={`mb-7 rounded-md p-3 ${reader.mode === "Focus" && index !== 1 ? "opacity-25" : ""} ${reader.mode === "ADHD" && index === 1 ? "border-l-4 border-cyan bg-cyan/10" : ""}`}
              >
                {paragraph.split(" ").map((word, wordIndex) => (
                  <span key={`${word}-${wordIndex}`} className={index === 1 && wordIndex === 4 ? "reader-word active" : ""}>{word} </span>
                ))}
              </p>
            ))}
          </article>
        </section>

        <div className="space-y-5">
          <ReaderControls />
          <aside className="glass rounded-lg p-4">
            <h2 className="text-lg font-bold">Annotations</h2>
            <div className="mt-4 space-y-3">
              <div className="rounded-md border border-violet/30 bg-violet/10 p-3 text-sm">Bookmark: important design principle on paragraph 2.</div>
              <div className="rounded-md border border-cyan/30 bg-cyan/10 p-3 text-sm">Highlight: "return attention to the reader".</div>
            </div>
          </aside>
          <AiAssistantPanel seedText={sampleText.join(" ")} />
        </div>
      </div>
    </AppShell>
  );
}
