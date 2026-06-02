"use client";

import { useEffect } from "react";
import { useReaderStore } from "@/store/useReaderStore";

const STORAGE_KEY = "novaread_reader_settings";

type ReaderSettings = {
  mode?: string;
  fontFamily?: string;
  fontSize?: number;
  letterSpacing?: number;
  wordSpacing?: number;
  lineHeight?: number;
  paragraphWidth?: number;
};

function loadSettings(): ReaderSettings {
  if (typeof window === "undefined") return {};

  try {
    return JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "{}") as ReaderSettings;
  } catch {
    return {};
  }
}

export function ReaderSettingsProvider({ children }: { children: React.ReactNode }) {
  const hydrateReaderSettings = useReaderStore((state) => state.hydrateReaderSettings);
  const mode = useReaderStore((state) => state.mode);

  useEffect(() => {
    const stored = loadSettings();
    if (Object.keys(stored).length > 0) {
      hydrateReaderSettings(stored as any);
    }
  }, [hydrateReaderSettings]);

  useEffect(() => {
    document.body.classList.toggle("dyslexia-mode", mode === "Dyslexia");
  }, [mode]);

  return <>{children}</>;
}
