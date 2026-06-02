"use client";

import { useMemo, useState } from "react";
import { AlignCenter, AlignLeft, Bookmark, Highlighter, Minus, Pause, Play, Plus, Volume2 } from "lucide-react";
import { readingModes } from "@/lib/data";
import { useReaderStore } from "@/store/useReaderStore";

const fonts = ["OpenDyslexic", "Lexend", "Arial", "Roboto", "Verdana"];

export function ReaderControls() {
  const state = useReaderStore();
  const [rate, setRate] = useState(1);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const speechText = useMemo(
    () => "Accessible reading is a collection of small choices that reduce effort and return attention to the reader.",
    []
  );

  function speak() {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(speechText);
    utterance.rate = rate;
    utterance.onend = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  }

  function pause() {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.pause();
      setIsSpeaking(false);
    }
  }

  return (
    <aside className="glass rounded-lg p-4">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-lg font-bold">Reader controls</h2>
        <div className="flex gap-1">
          {[Highlighter, Bookmark, AlignLeft, AlignCenter].map((Icon, index) => (
            <button key={index} className="flex size-10 items-center justify-center rounded-md border border-white/10 bg-white/8" title={Icon.name}>
              <Icon size={17} />
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-2">
        {readingModes.map((mode) => (
          <button
            key={mode}
            onClick={() => state.setMode(mode)}
            className={`min-h-10 rounded-md border px-3 text-sm transition ${state.mode === mode ? "border-cyan bg-cyan text-ink" : "border-white/12 bg-white/7 text-white/78"}`}
          >
            {mode}
          </button>
        ))}
      </div>

      <label className="mt-5 block text-sm text-white/68">Font family</label>
      <select
        value={state.fontFamily}
        onChange={(event) => state.setReaderValue("fontFamily", event.target.value)}
        className="mt-2 w-full rounded-md border border-white/12 bg-ink px-3 py-3 text-white"
      >
        {fonts.map((font) => <option key={font}>{font}</option>)}
      </select>

      <div className="mt-5 space-y-4">
        <Slider label="Font size" value={state.fontSize} min={15} max={32} step={1} onChange={(value) => state.setReaderValue("fontSize", value)} />
        <Slider label="Letter spacing" value={state.letterSpacing} min={0} max={0.18} step={0.01} onChange={(value) => state.setReaderValue("letterSpacing", value)} />
        <Slider label="Word spacing" value={state.wordSpacing} min={0} max={0.4} step={0.02} onChange={(value) => state.setReaderValue("wordSpacing", value)} />
        <Slider label="Line height" value={state.lineHeight} min={1.25} max={2.3} step={0.05} onChange={(value) => state.setReaderValue("lineHeight", value)} />
        <Slider label="Paragraph width" value={state.paragraphWidth} min={520} max={980} step={20} onChange={(value) => state.setReaderValue("paragraphWidth", value)} />
      </div>

      <div className="mt-5 rounded-lg border border-white/10 bg-white/7 p-4">
        <div className="flex items-center justify-between">
          <span className="font-semibold">Text to speech</span>
          <Volume2 size={18} className="text-cyan" />
        </div>
        <div className="mt-4 flex items-center gap-2">
          <button onClick={speak} className="flex size-10 items-center justify-center rounded-md bg-white text-ink" title="Play"><Play size={17} /></button>
          <button onClick={pause} className="flex size-10 items-center justify-center rounded-md border border-white/12" title="Pause"><Pause size={17} /></button>
          <button onClick={() => setRate((value) => Math.max(0.6, Number((value - 0.1).toFixed(1))))} className="flex size-10 items-center justify-center rounded-md border border-white/12" title="Slower"><Minus size={17} /></button>
          <button onClick={() => setRate((value) => Math.min(1.8, Number((value + 0.1).toFixed(1))))} className="flex size-10 items-center justify-center rounded-md border border-white/12" title="Faster"><Plus size={17} /></button>
        </div>
        <p className="mt-3 text-xs text-white/52">{isSpeaking ? "Speaking" : "Ready"} at {rate.toFixed(1)}x</p>
      </div>
    </aside>
  );
}

function Slider({ label, value, min, max, step, onChange }: { label: string; value: number; min: number; max: number; step: number; onChange: (value: number) => void }) {
  return (
    <label className="block">
      <span className="flex justify-between text-sm text-white/68"><span>{label}</span><span>{value}</span></span>
      <input
        className="mt-2 w-full accent-cyan"
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </label>
  );
}
