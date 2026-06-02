"use client";

import { AppShell } from "@/components/AppShell";
import { useReaderStore } from "@/store/useReaderStore";

const toggles = ["Offline reading", "Collaborative annotations", "Smart reminders", "OLED dark mode", "Blue light reduction", "Auto-generate flashcards"];
const selectRows = [
  ["Preferred AI output", ["Concise", "Detailed", "Study guide", "Flashcards"]],
  ["Storage region", ["US East", "US West", "EU Central", "Asia Pacific"]]
];

const readerModes = ["Dyslexia", "Focus", "Eye Comfort", "Dark", "OLED", "Light", "ADHD"];

export default function SettingsPage() {
  const readerMode = useReaderStore((state) => state.mode);
  const setMode = useReaderStore((state) => state.setMode);

  return (
    <AppShell>
      <section className="mx-auto max-w-5xl glass rounded-lg p-6">
        <p className="text-sm font-semibold text-cyan">Workspace</p>
        <h1 className="mt-2 text-3xl font-extrabold">Settings</h1>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {toggles.map((toggle) => (
            <label key={toggle} className="flex items-center justify-between rounded-lg border border-white/10 bg-white/7 p-4">
              <span>{toggle}</span>
              <input type="checkbox" className="size-5 accent-cyan" defaultChecked={toggle !== "Collaborative annotations"} />
            </label>
          ))}
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <label className="block text-sm text-white/68">
            Default reader mode
            <select
              value={readerMode}
              onChange={(event) => setMode(event.target.value)}
              className="mt-2 w-full rounded-md border border-white/12 bg-ink px-3 py-3 text-white"
            >
              {readerModes.map((mode) => (
                <option key={mode} value={mode}>{mode}</option>
              ))}
            </select>
          </label>
          {selectRows.map(([label, options]) => (
            <label key={label as string} className="block text-sm text-white/68">
              {label as string}
              <select className="mt-2 w-full rounded-md border border-white/12 bg-ink px-3 py-3 text-white">
                {(options as string[]).map((option) => <option key={option}>{option}</option>)}
              </select>
            </label>
          ))}
        </div>
      </section>
    </AppShell>
  );
}
