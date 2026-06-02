import path from "path";

export async function extractTextFromUpload(file: Express.Multer.File) {
  const extension = path.extname(file.originalname).toLowerCase();
  const base = `Extracted preview for ${file.originalname}.`;

  if ([".txt", ".md"].includes(extension)) {
    return file.buffer.toString("utf8");
  }

  if ([".png", ".jpg", ".jpeg", ".webp", ".tiff"].includes(extension)) {
    return `${base} OCR provider hook should process image text here.`;
  }

  return `${base} Document parser hook should extract text from ${extension || "unknown"} files here.`;
}
