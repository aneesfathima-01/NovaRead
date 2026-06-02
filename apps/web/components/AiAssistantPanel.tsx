"use client";

import { useMemo, useState } from "react";
import { Bot, Languages, MessageSquareText, NotebookPen, Send, Sparkles } from "lucide-react";

const actions = [
  { id: "summarize", label: "Summarize", icon: Sparkles },
  { id: "simplify", label: "Simplify", icon: MessageSquareText },
  { id: "translate", label: "Translate", icon: Languages },
  { id: "study-notes", label: "Notes", icon: NotebookPen }
];

function createLocalResponse(action: string, text: string) {
  const clean = text.trim() || "Select or paste document text to get a grounded answer.";

  if (action === "simplify") {
    return `Simplified: ${clean.split(/[.!?]/)[0] || clean}. Main idea: make the reading task easier to follow, then act on one point at a time.`;
  }

  if (action === "translate") {
    return "Translation preview: Connect the API to translate this passage into your selected language while preserving headings and notes.";
  }

  if (action === "study-notes") {
    return ["Study notes:", "- Key point: Reading tools should adapt to the reader.", "- Remember: spacing, focus, voice, and AI support work best together.", "- Review question: What friction does this document remove?"].join("\n");
  }

  return `Summary: ${clean.slice(0, 220)}${clean.length > 220 ? "..." : ""}`;
}

export function AiAssistantPanel({ seedText = "" }: { seedText?: string }) {
  const [action, setAction] = useState(actions[0].id);
  const [text, setText] = useState(seedText);
  const [output, setOutput] = useState("Ask NovaRead to summarize, simplify, translate, or turn a passage into study notes.");
  const [isWorking, setIsWorking] = useState(false);

  const activeLabel = useMemo(() => actions.find((item) => item.id === action)?.label ?? "Run", [action]);

  async function runAssistant() {
    setIsWorking(true);
    await new Promise((resolve) => setTimeout(resolve, 250));
    setOutput(createLocalResponse(action, text));
    setIsWorking(false);
  }

  return (
    <aside className="glass rounded-lg p-5">
      <div className="flex items-center gap-3">
        <Bot className="text-cyan" />
        <h2 className="text-xl font-bold">AI Assistant</h2>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2">
        {actions.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setAction(item.id)}
              className={`inline-flex min-h-10 items-center justify-center gap-2 rounded-md border px-3 text-sm ${action === item.id ? "border-cyan bg-cyan text-ink" : "border-white/12 bg-white/7 text-white/76"}`}
            >
              <Icon size={15} />
              {item.label}
            </button>
          );
        })}
      </div>

      <textarea
        value={text}
        onChange={(event) => setText(event.target.value)}
        className="mt-4 min-h-28 w-full resize-none rounded-md border border-white/12 bg-white/8 p-3 text-sm text-white outline-none placeholder:text-white/42"
        placeholder="Paste a paragraph or use selected reader text..."
      />

      <button
        onClick={runAssistant}
        className="mt-3 inline-flex w-full min-h-11 items-center justify-center gap-2 rounded-md bg-cyan px-4 font-semibold text-ink disabled:opacity-60"
        disabled={isWorking}
      >
        <Send size={16} />
        {isWorking ? "Thinking" : activeLabel}
      </button>

      <pre className="mt-4 whitespace-pre-wrap rounded-md border border-white/10 bg-ink/45 p-4 text-sm leading-6 text-white/78">{output}</pre>
    </aside>
  );
}
