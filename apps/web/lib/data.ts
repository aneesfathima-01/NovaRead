import {
  Accessibility,
  AudioLines,
  Brain,
  FileSearch,
  FolderKanban,
  Highlighter,
  Languages,
  Lock,
  Mic2,
  ScanText,
  Sparkles,
  Timer,
  UploadCloud
} from "lucide-react";

export const features = [
  { title: "Universal Library", icon: FolderKanban, text: "Store PDFs, DOCX, EPUB, PPT, scans, notes, and extracted OCR text in one cloud workspace." },
  { title: "AI Reading Assistant", icon: Brain, text: "Summaries, simplification, explanations, translations, study notes, Q&A, and flashcards." },
  { title: "Dyslexia Controls", icon: Accessibility, text: "OpenDyslexic-ready fonts, spacing, paragraph width, warm backgrounds, and mode presets." },
  { title: "Natural Voice", icon: AudioLines, text: "Text-to-speech controls with speed, voice selection, word highlighting, and language support." },
  { title: "OCR Uploads", icon: ScanText, text: "Image and scan ingestion pipeline with searchable text extraction." },
  { title: "Private by Design", icon: Lock, text: "JWT auth, secure upload policy, rate limits, and deployment-ready environment separation." }
];

export const dashboardStats = [
  { label: "Reading streak", value: "18 days" },
  { label: "Words read", value: "42.8k" },
  { label: "Avg. speed", value: "238 wpm" },
  { label: "Focus score", value: "91%" },
  { label: "AI notes", value: "126" },
  { label: "Annotations", value: "384" }
];

export const documents = [
  { id: "sample", title: "Neuroinclusive Product Design", type: "PDF", progress: 68, tag: "Research", favorite: true },
  { id: "epub", title: "Kind Learning Systems", type: "EPUB", progress: 32, tag: "Book", favorite: false },
  { id: "ocr", title: "Scanned Lecture Notes", type: "Image OCR", progress: 84, tag: "Study", favorite: true },
  { id: "docx", title: "Accessibility Audit Draft", type: "DOCX", progress: 45, tag: "Work", favorite: false },
  { id: "slides", title: "Cognitive Load Workshop", type: "PPT", progress: 18, tag: "Training", favorite: false },
  { id: "notes", title: "Focus Reading Notes", type: "TXT", progress: 96, tag: "Notes", favorite: true }
];

export const readingModes = [
  "Dark",
  "OLED",
  "Light",
  "Focus",
  "Dyslexia",
  "ADHD",
  "Eye Comfort"
];

export const tools = [
  { label: "Upload", icon: UploadCloud },
  { label: "Search", icon: FileSearch },
  { label: "Highlight", icon: Highlighter },
  { label: "Translate", icon: Languages },
  { label: "Voice", icon: Mic2 },
  { label: "Timer", icon: Timer },
  { label: "AI", icon: Sparkles }
];

export const sampleText = [
  "Accessible reading is not a single feature. It is a collection of small choices that reduce effort and return attention to the reader.",
  "NovaRead adjusts typography, spacing, voice, translation, focus, and document structure so each person can shape a reading environment around their own brain.",
  "The assistant can explain difficult paragraphs, produce study notes, create flashcards, and answer questions grounded in the uploaded document.",
  "Progress, annotations, and preferences stay attached to the reader profile so every device opens into the same comfortable workspace."
];
