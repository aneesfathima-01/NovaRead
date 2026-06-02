import { Router } from "express";
import multer from "multer";
import { z } from "zod";
import { prisma } from "@novaread/database";
import { requireAuth, type AuthenticatedRequest } from "../middleware/auth";
import { extractTextFromUpload } from "../services/extraction";
import { storeUpload } from "../services/storage";

const router = Router();
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 50 * 1024 * 1024 }
});

const documentTypes = ["PDF", "DOCX", "TXT", "EPUB", "IMAGE", "PPT", "NOTE"] as const;

function parseTags(value: string | null | undefined) {
  if (!value) {
    return [];
  }

  try {
    const tags = JSON.parse(value);
    return Array.isArray(tags) ? tags.filter((tag): tag is string => typeof tag === "string") : [];
  } catch {
    return [];
  }
}

function serializeTags(tags: string[]) {
  return JSON.stringify(tags.map((tag) => tag.trim()).filter(Boolean));
}

function toDocumentResponse<T extends { tags: string }>(document: T) {
  return { ...document, tags: parseTags(document.tags) };
}

router.use(requireAuth);

router.get("/", async (req: AuthenticatedRequest, res) => {
  const q = String(req.query.q ?? "").trim();
  const documents = await prisma.document.findMany({
    where: {
      userId: req.user!.id,
      OR: q
        ? [
            { title: { contains: q } },
            { extractedText: { contains: q } },
            { tags: { contains: q } }
          ]
        : undefined
    },
    orderBy: { updatedAt: "desc" }
  });

  res.json({ documents: documents.map(toDocumentResponse) });
});

router.post("/upload", upload.single("file"), async (req: AuthenticatedRequest, res) => {
  if (!req.file) {
    return res.status(400).json({ message: "File is required" });
  }

  const storage = await storeUpload(req.file);
  const extractedText = await extractTextFromUpload(req.file);
  const type = documentTypes.includes(req.body.type) ? req.body.type : "PDF";
  const tags = req.body.tags ? String(req.body.tags).split(",") : [];
  const document = await prisma.document.create({
    data: {
      title: req.body.title || req.file.originalname,
      type,
      tags: serializeTags(tags),
      storageUrl: storage.url,
      extractedText,
      userId: req.user!.id
    }
  });

  res.status(201).json({ document: toDocumentResponse(document) });
});

router.patch("/:id", async (req: AuthenticatedRequest, res) => {
  const input = z.object({
    title: z.string().optional(),
    favorite: z.boolean().optional(),
    progress: z.number().min(0).max(100).optional(),
    tags: z.array(z.string()).optional()
  }).parse(req.body);

  const existing = await prisma.document.findFirst({
    where: { id: req.params.id, userId: req.user!.id }
  });

  if (!existing) {
    return res.status(404).json({ message: "Document not found" });
  }

  const document = await prisma.document.update({
    where: { id: existing.id },
    data: { ...input, tags: input.tags ? serializeTags(input.tags) : undefined }
  });

  res.json({ document: toDocumentResponse(document) });
});

export { router as documentRouter };
