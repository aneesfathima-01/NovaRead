import Link from "next/link";
import { ArrowRight, CheckCircle2, PlayCircle } from "lucide-react";
import { OrbitalReaderShell } from "@/components/OrbitalReaderShell";
import { TopNav } from "@/components/TopNav";
import { features } from "@/lib/data";

const faqs = [
  ["Can NovaRead process scans?", "Yes. The upload pipeline is designed for OCR extraction from images and scanned PDFs."],
  ["Does it support dyslexia-friendly reading?", "Yes. It includes typography, spacing, focus, ruler, and soft-background controls."],
  ["Can teams collaborate?", "The schema and API include collaborative annotation foundations for premium plans."]
];

export default function LandingPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-ink text-white">
      <TopNav />
      <section className="relative flex min-h-[92vh] items-center px-4 pt-24">
        <OrbitalReaderShell />
        <div className="mx-auto grid w-full max-w-7xl gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:items-center">
          <div className="max-w-3xl">
            <p className="mb-5 inline-flex rounded-md border border-cyan/25 bg-cyan/10 px-4 py-2 text-sm text-cyan">AI reading workspace for every brain</p>
            <h1 className="text-5xl font-extrabold leading-tight tracking-normal sm:text-6xl lg:text-7xl">NovaRead</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/76">
              Upload, store, listen to, customize, annotate, simplify, and search every document in a futuristic accessibility-first workspace.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/dashboard" className="inline-flex items-center justify-center gap-2 rounded-md bg-white px-6 py-4 font-semibold text-ink shadow-glow">
                Open dashboard <ArrowRight size={18} />
              </Link>
              <Link href="/reader/sample" className="inline-flex items-center justify-center gap-2 rounded-md border border-white/18 px-6 py-4 font-semibold text-white hover:bg-white/10">
                <PlayCircle size={18} /> Try reader
              </Link>
            </div>
          </div>
          <div className="glass rounded-lg p-4 shadow-soft">
            <div className="rounded-lg bg-paper p-5 text-ink">
              <div className="mb-4 flex items-center justify-between">
                <span className="font-bold">Live reading profile</span>
                <span className="rounded-md bg-violet/15 px-3 py-1 text-sm text-violet">Dyslexia mode</span>
              </div>
              <div className="space-y-3 text-lg leading-8">
                <p className="rounded-md bg-cyan/10 p-3">Focus keeps the current paragraph visible while the rest of the page stays quiet.</p>
                <p className="rounded-md bg-violet/10 p-3">AI explains dense language and turns documents into study notes.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-paper px-4 py-20 text-ink">
        <div className="mx-auto max-w-7xl">
          <h2 className="max-w-3xl text-4xl font-extrabold">One workspace for reading, accessibility, storage, AI, and focus.</h2>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <article key={feature.title} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
                  <Icon className="text-ocean" />
                  <h3 className="mt-5 text-xl font-bold">{feature.title}</h3>
                  <p className="mt-3 leading-7 text-slate-600">{feature.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-4 py-20">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-3">
          {["Starter", "Pro", "Team"].map((plan, index) => (
            <article key={plan} className="glass rounded-lg p-6">
              <h3 className="text-2xl font-bold">{plan}</h3>
              <p className="mt-3 text-white/68">{index === 0 ? "Personal reading basics" : index === 1 ? "AI-powered accessible workspace" : "Collaboration and admin controls"}</p>
              <p className="mt-6 text-4xl font-extrabold">{index === 0 ? "$0" : index === 1 ? "$12" : "$29"}<span className="text-base text-white/60">/mo</span></p>
              <ul className="mt-6 space-y-3 text-sm text-white/78">
                {["Cloud library", "Reader modes", "Annotations", "AI assistant"].map((item) => (
                  <li key={item} className="flex items-center gap-2"><CheckCircle2 size={17} className="text-cyan" /> {item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-white px-4 py-20 text-ink">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">
          <div>
            <h2 className="text-4xl font-extrabold">Loved by readers who need documents to adapt.</h2>
            <p className="mt-4 leading-8 text-slate-600">Built for students, researchers, professionals, and neurodivergent readers who want less friction and more understanding.</p>
          </div>
          <div className="space-y-4">
            {faqs.map(([q, a]) => (
              <details key={q} className="rounded-lg border border-slate-200 bg-paper p-5">
                <summary className="cursor-pointer font-bold">{q}</summary>
                <p className="mt-3 text-slate-600">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <footer className="px-4 py-10 text-center text-sm text-white/60">NovaRead © 2026. Accessible reading, beautifully engineered.</footer>
    </main>
  );
}
