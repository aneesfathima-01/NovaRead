import { Router } from "express";
import { z } from "zod";
import { prisma } from "@novaread/database";
import { requireAuth, type AuthenticatedRequest } from "../middleware/auth";

const router = Router();
router.use(requireAuth);

function serializePosition(position: unknown) {
  return position === undefined ? undefined : JSON.stringify(position);
}

function parsePosition(position: string | null) {
  if (!position) {
    return null;
  }

  try {
    return JSON.parse(position);
  } catch {
    return null;
  }
}

function toAnnotationResponse<T extends { position: string | null }>(annotation: T) {
  return { ...annotation, position: parsePosition(annotation.position) };
}

router.get("/:documentId", async (req: AuthenticatedRequest, res) => {
  const document = await prisma.document.findFirst({
    where: { id: req.params.documentId, userId: req.user!.id },
    select: { id: true }
  });

  if (!document) {
    return res.status(404).json({ message: "Document not found" });
  }

  const annotations = await prisma.annotation.findMany({
    where: { userId: req.user!.id, documentId: req.params.documentId },
    orderBy: { createdAt: "desc" }
  });
  res.json({ annotations: annotations.map(toAnnotationResponse) });
});

router.post("/", async (req: AuthenticatedRequest, res) => {
  const input = z.object({
    documentId: z.string(),
    kind: z.string(),
    quote: z.string(),
    note: z.string().optional(),
    color: z.string().optional(),
    page: z.number().int().optional(),
    position: z.unknown().optional()
  }).parse(req.body);

  const document = await prisma.document.findFirst({
    where: { id: input.documentId, userId: req.user!.id },
    select: { id: true }
  });

  if (!document) {
    return res.status(404).json({ message: "Document not found" });
  }

  const annotation = await prisma.annotation.create({
    data: { ...input, userId: req.user!.id, position: serializePosition(input.position) }
  });

  res.status(201).json({ annotation: toAnnotationResponse(annotation) });
});

export { router as annotationRouter };
