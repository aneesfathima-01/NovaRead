import { Activity, AlertTriangle, Database, HardDrive, Shield, Users } from "lucide-react";
import { AppShell } from "@/components/AppShell";

const cards = [
  { label: "Users", value: "12,408", icon: Users },
  { label: "Storage", value: "8.4 TB", icon: HardDrive },
  { label: "AI calls", value: "284k", icon: Activity },
  { label: "Open reports", value: "34", icon: AlertTriangle }
];

const jobs = [
  ["OCR batch", "142 files queued", "Processing"],
  ["Storage policy", "Private signed access enabled", "Healthy"],
  ["AI moderation", "3 documents flagged for review", "Review"],
  ["Database backups", "Last backup 18 minutes ago", "Healthy"]
];

export default function AdminPage() {
  return (
    <AppShell>
      <section className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-cyan">Operations</p>
            <h1 className="mt-2 text-3xl font-extrabold">Admin panel</h1>
          </div>
          <button className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-white px-4 font-semibold text-ink">
            <Shield size={17} /> Audit access
          </button>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-4">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <div key={card.label} className="glass rounded-lg p-5">
                <Icon className="text-cyan" size={20} />
                <p className="mt-4 text-sm text-white/58">{card.label}</p>
                <p className="mt-2 text-3xl font-bold">{card.value}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_340px]">
          <div className="glass rounded-lg p-5">
            <h2 className="text-xl font-bold">Pipeline monitoring</h2>
            <div className="mt-4 overflow-hidden rounded-lg border border-white/10">
              {jobs.map(([name, detail, status]) => (
                <div key={name} className="grid gap-2 border-b border-white/10 bg-white/7 p-4 last:border-b-0 sm:grid-cols-[1fr_1.4fr_auto]">
                  <span className="font-semibold">{name}</span>
                  <span className="text-white/62">{detail}</span>
                  <span className="rounded-md bg-cyan/12 px-3 py-1 text-sm text-cyan">{status}</span>
                </div>
              ))}
            </div>
          </div>
          <aside className="glass rounded-lg p-5">
            <Database className="text-cyan" />
            <h2 className="mt-4 text-xl font-bold">System posture</h2>
            <p className="mt-3 leading-7 text-white/64">API health, storage policy, auth configuration, rate limits, and backups are grouped here for deployment review.</p>
          </aside>
        </div>
      </section>
    </AppShell>
  );
}
