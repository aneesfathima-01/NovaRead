import { Accessibility, Brain, FileText, ShieldCheck, Volume2, Workflow } from "lucide-react";
import { TopNav } from "@/components/TopNav";

const principles = [
  { title: "Reader-owned settings", icon: Accessibility, text: "Typography, spacing, contrast, ruler, focus, and voice choices follow the reader across documents." },
  { title: "Document intelligence", icon: Brain, text: "AI support is grounded in the current text, with summaries, explanations, translations, and study notes close at hand." },
  { title: "Full document memory", icon: FileText, text: "Files, OCR text, annotations, progress, tags, and reading sessions live together instead of scattering across tools." },
  { title: "Private workflow", icon: ShieldCheck, text: "The backend is ready for JWT auth, upload storage, rate limits, database-backed records, and deployment separation." },
  { title: "Voice-first reading", icon: Volume2, text: "Browser speech controls make listening part of the normal reader surface, not an afterthought." },
  { title: "Team extensible", icon: Workflow, text: "Admin, collaboration, and reporting foundations are in place for classrooms, teams, and assisted-reading programs." }
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-paper px-4 pb-20 pt-28 text-ink">
      <TopNav />
      <section className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold text-ocean">About NovaRead</p>
        <h1 className="mt-3 max-w-4xl text-5xl font-extrabold leading-tight">Reading should adapt to people.</h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">
          NovaRead combines document storage, accessibility customization, AI assistance, voice reading, analytics, and admin controls into one calm workspace for dyslexic, ADHD, low-vision, multilingual, and high-volume readers.
        </p>
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {principles.map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.title} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
                <Icon className="text-ocean" />
                <h2 className="mt-5 text-xl font-bold">{item.title}</h2>
                <p className="mt-3 leading-7 text-slate-600">{item.text}</p>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}
