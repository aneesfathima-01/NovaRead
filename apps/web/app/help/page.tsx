import { AppShell } from "@/components/AppShell";

const topics = [
  ["Uploading documents", "Drag files into the dashboard intake area or choose files from your device. Uploaded files can be tagged, searched, and opened in the reader."],
  ["Using OCR", "Scans and images move through the extraction service so the text can be searched, read aloud, summarized, and annotated."],
  ["Changing reader modes", "Use reader controls to switch between dark, light, dyslexia, focus, ADHD, OLED, and eye-comfort modes."],
  ["Exporting annotations", "Reader annotations are grouped by document and designed to export as study notes or review packets."],
  ["Managing AI usage", "The assistant panel works locally as a preview and connects to the API when OpenAI credentials are configured."],
  ["Privacy basics", "Keep JWT secrets, database URLs, and provider keys in environment variables. Use signed private storage for production files."]
];

export default function HelpPage() {
  return (
    <AppShell>
      <section className="mx-auto max-w-5xl glass rounded-lg p-6">
        <p className="text-sm font-semibold text-cyan">Support</p>
        <h1 className="mt-2 text-3xl font-extrabold">Help center</h1>
        <div className="mt-6 space-y-3">
          {topics.map(([topic, text]) => (
            <details key={topic} className="rounded-lg border border-white/10 bg-white/7 p-4">
              <summary className="cursor-pointer font-bold">{topic}</summary>
              <p className="mt-3 leading-7 text-white/64">{text}</p>
            </details>
          ))}
        </div>
      </section>
    </AppShell>
  );
}
