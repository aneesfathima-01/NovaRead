import { Router } from "express";
import { prisma } from "@novaread/database";
import { requireAuth, type AuthenticatedRequest } from "../middleware/auth";

const router = Router();
router.use(requireAuth);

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

function toDocumentResponse<T extends { tags: string }>(document: T) {
  return { ...document, tags: parseTags(document.tags) };
}

router.get("/", async (req: AuthenticatedRequest, res) => {
  const q = String(req.query.q ?? "").trim();

  const [documents, annotations] = await Promise.all([
    prisma.document.findMany({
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
      take: 12
    }),
    prisma.annotation.findMany({
      where: {
        userId: req.user!.id,
        OR: q ? [{ quote: { contains: q } }, { note: { contains: q } }] : undefined
      },
      take: 12
    })
  ]);

  res.json({ documents: documents.map(toDocumentResponse), annotations, suggestions: [q, `${q} summary`, `${q} annotation`].filter(Boolean) });
});

export { router as searchRouter };
