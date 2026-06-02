import { Router } from "express";
import { z } from "zod";
import { prisma } from "@novaread/database";
import { requireAuth, type AuthenticatedRequest } from "../middleware/auth";

const router = Router();
router.use(requireAuth);

router.put("/preferences", async (req: AuthenticatedRequest, res) => {
  const input = z.object({
    theme: z.string().optional(),
    readingMode: z.string().optional(),
    fontFamily: z.string().optional(),
    fontSize: z.number().optional(),
    letterSpacing: z.number().optional(),
    wordSpacing: z.number().optional(),
    lineHeight: z.number().optional(),
    paragraphWidth: z.number().optional(),
    ttsVoice: z.string().optional(),
    ttsSpeed: z.number().optional()
  }).parse(req.body);

  const preferences = await prisma.userPreference.upsert({
    where: { userId: req.user!.id },
    create: { userId: req.user!.id, ...input },
    update: input
  });

  res.json({ preferences });
});

router.post("/sessions", async (req: AuthenticatedRequest, res) => {
  const input = z.object({
    documentId: z.string(),
    seconds: z.number().int().min(0),
    wordsRead: z.number().int().min(0),
    focusScore: z.number().min(0).max(100).default(0)
  }).parse(req.body);

  const document = await prisma.document.findFirst({
    where: { id: input.documentId, userId: req.user!.id },
    select: { id: true }
  });

  if (!document) {
    return res.status(404).json({ message: "Document not found" });
  }

  const session = await prisma.readingSession.create({
    data: { ...input, userId: req.user!.id }
  });

  res.status(201).json({ session });
});

export { router as readerRouter };
