"use client";

import { useRef, useState } from "react";
import { Cloud, FileUp, UploadCloud, X } from "lucide-react";

type QueuedFile = {
  name: string;
  type: string;
  size: number;
  progress: number;
};

function formatSize(size: number) {
  if (size < 1024 * 1024) {
    return `${Math.max(1, Math.round(size / 1024))} KB`;
  }
  return `${(size / 1024 / 1024).toFixed(1)} MB`;
}

export function UploadDropzone() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [files, setFiles] = useState<QueuedFile[]>([]);
  const [isDragging, setIsDragging] = useState(false);

  function queueFiles(fileList: FileList | null) {
    if (!fileList) {
      return;
    }

    const queued = Array.from(fileList).map((file) => ({
      name: file.name,
      type: file.name.split(".").pop()?.toUpperCase() || "FILE",
      size: file.size,
      progress: Math.floor(42 + Math.random() * 58)
    }));

    setFiles((current) => [...queued, ...current].slice(0, 5));
  }

  return (
    <div
      onDragOver={(event) => {
        event.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={(event) => {
        event.preventDefault();
        setIsDragging(false);
        queueFiles(event.dataTransfer.files);
      }}
      className={`glass rounded-lg border-2 border-dashed p-5 text-center transition ${isDragging ? "border-cyan bg-cyan/12" : "border-cyan/35"}`}
    >
      <input
        ref={inputRef}
        type="file"
        multiple
        className="hidden"
        accept=".pdf,.doc,.docx,.txt,.epub,.ppt,.pptx,.png,.jpg,.jpeg"
        onChange={(event) => queueFiles(event.target.files)}
      />
      <Cloud className="mx-auto text-cyan" />
      <h2 className="mt-3 text-xl font-bold">Document intake</h2>
      <p className="mt-2 text-sm text-white/62">PDF, DOCX, TXT, EPUB, decks, images, scans, and notes.</p>
      <button
        onClick={() => inputRef.current?.click()}
        className="mt-4 inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-white px-4 font-semibold text-ink"
      >
        <UploadCloud size={17} />
        Choose files
      </button>

      {files.length > 0 && (
        <div className="mt-5 space-y-2 text-left">
          {files.map((file) => (
            <div key={`${file.name}-${file.size}`} className="rounded-md border border-white/10 bg-white/7 p-3">
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <FileUp className="shrink-0 text-cyan" size={18} />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">{file.name}</p>
                    <p className="text-xs text-white/52">{file.type} - {formatSize(file.size)}</p>
                  </div>
                </div>
                <button onClick={() => setFiles((current) => current.filter((item) => item.name !== file.name))} title="Remove file">
                  <X size={16} />
                </button>
              </div>
              <div className="mt-3 h-2 rounded-full bg-white/10">
                <div className="h-2 rounded-full bg-cyan" style={{ width: `${file.progress}%` }} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
