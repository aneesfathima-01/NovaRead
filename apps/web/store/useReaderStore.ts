"use client";

import { create } from "zustand";

const STORAGE_KEY = "novaread_reader_settings";

type ReaderValueKeys = "mode" | "fontFamily" | "fontSize" | "letterSpacing" | "wordSpacing" | "lineHeight" | "paragraphWidth";

type ReaderState = {
  mode: string;
  fontFamily: string;
  fontSize: number;
  letterSpacing: number;
  wordSpacing: number;
  lineHeight: number;
  paragraphWidth: number;
  setMode: (mode: string) => void;
  setReaderValue: (key: Exclude<keyof ReaderState, "setMode" | "setReaderValue" | "hydrateReaderSettings">, value: string | number) => void;
  hydrateReaderSettings: (settings: Partial<Omit<ReaderState, "setMode" | "setReaderValue" | "hydrateReaderSettings">>) => void;
};

function getPersistedSettings(): Partial<Omit<ReaderState, "setMode" | "setReaderValue" | "hydrateReaderSettings">> {
  if (typeof window === "undefined") return {};

  try {
    return JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "{}") as Partial<Omit<ReaderState, "setMode" | "setReaderValue" | "hydrateReaderSettings">>;
  } catch {
    return {};
  }
}

function persistSettings(settings: Partial<Omit<ReaderState, "setMode" | "setReaderValue" | "hydrateReaderSettings">>) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
}

function serializeState(state: ReaderState): Omit<ReaderState, "setMode" | "setReaderValue" | "hydrateReaderSettings"> {
  return {
    mode: state.mode,
    fontFamily: state.fontFamily,
    fontSize: state.fontSize,
    letterSpacing: state.letterSpacing,
    wordSpacing: state.wordSpacing,
    lineHeight: state.lineHeight,
    paragraphWidth: state.paragraphWidth
  };
}

export const useReaderStore = create<ReaderState>((set) => ({
  mode: "Dyslexia",
  fontFamily: "Lexend",
  fontSize: 20,
  letterSpacing: 0.06,
  wordSpacing: 0.18,
  lineHeight: 1.8,
  paragraphWidth: 760,
  setMode: (mode) => set((state) => {
    const next = { ...serializeState(state), mode };
    persistSettings(next);
    return { mode };
  }),
  setReaderValue: (key, value) => set((state) => {
    const next = { ...serializeState(state), [key]: value } as Omit<ReaderState, "setMode" | "setReaderValue" | "hydrateReaderSettings">;
    persistSettings(next);
    return { [key]: value } as Partial<ReaderState>;
  }),
  hydrateReaderSettings: (settings) => set(settings)
}));
