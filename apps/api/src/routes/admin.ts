import { Router } from "express";
import { prisma } from "@novaread/database";
import { requireAdmin, requireAuth } from "../middleware/auth";

const router = Router();
router.use(requireAuth, requireAdmin);

router.get("/overview", async (_req, res) => {
  const [users, documents, sessions] = await Promise.all([
    prisma.user.count(),
    prisma.document.count(),
    prisma.readingSession.count()
  ]);

  res.json({
    users,
    documents,
    sessions,
    storage: { provider: "cloud-ready", usedBytes: 0 },
    aiUsage: { requestsThisMonth: 0 }
  });
});

export { router as adminRouter };
