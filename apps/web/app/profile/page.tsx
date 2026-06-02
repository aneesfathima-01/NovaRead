import { Award, BookOpen, Clock, Flame } from "lucide-react";
import { AppShell } from "@/components/AppShell";

const achievements = [
  { label: "18 day streak", icon: Flame },
  { label: "42.8k words", icon: BookOpen },
  { label: "11.4 hours focused", icon: Clock },
  { label: "384 annotations", icon: Award }
];

export default function ProfilePage() {
  return (
    <AppShell>
      <section className="mx-auto grid max-w-6xl gap-5 lg:grid-cols-[1fr_360px]">
        <div className="glass rounded-lg p-6">
          <p className="text-sm font-semibold text-cyan">Account</p>
          <h1 className="mt-2 text-3xl font-extrabold">Profile</h1>
          <div className="mt-6 grid gap-4">
            <label className="block text-sm text-white/68">Name<input defaultValue="Nova Reader" className="mt-2 w-full rounded-md border border-white/12 bg-white/8 px-3 py-3 text-white outline-none" /></label>
            <label className="block text-sm text-white/68">Email<input defaultValue="reader@novaread.app" className="mt-2 w-full rounded-md border border-white/12 bg-white/8 px-3 py-3 text-white outline-none" /></label>
            <label className="block text-sm text-white/68">Learning goal<textarea defaultValue="Read research papers with less fatigue and better recall." className="mt-2 min-h-28 w-full rounded-md border border-white/12 bg-white/8 px-3 py-3 text-white outline-none" /></label>
            <button className="w-fit rounded-md bg-white px-5 py-3 font-semibold text-ink">Save profile</button>
          </div>
        </div>
        <aside className="glass rounded-lg p-6">
          <h2 className="text-xl font-bold">Reading identity</h2>
          <div className="mt-5 grid gap-3">
            {achievements.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="flex items-center gap-3 rounded-md border border-white/10 bg-white/7 p-3">
                  <Icon className="text-cyan" size={18} />
                  <span>{item.label}</span>
                </div>
              );
            })}
          </div>
        </aside>
      </section>
    </AppShell>
  );
}
