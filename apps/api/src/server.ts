import "express-async-errors";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import { Prisma } from "@prisma/client";
import { prisma } from "@novaread/database";
import { config } from "./config";
import { authRouter } from "./routes/auth";
import { documentRouter } from "./routes/documents";
import { readerRouter } from "./routes/reader";
import { annotationRouter } from "./routes/annotations";
import { aiRouter } from "./routes/ai";
import { searchRouter } from "./routes/search";
import { adminRouter } from "./routes/admin";

const app = express();

app.use(helmet());
app.use(cors({ origin: config.frontendUrl, credentials: true }));
app.use(express.json({ limit: "2mb" }));
app.use(rateLimit({ windowMs: 60_000, limit: 120, standardHeaders: true, legacyHeaders: false }));

app.get("/health", (_req, res) => res.json({ ok: true, service: "novaread-api" }));
app.get("/health/db", async (_req, res) => {
  await prisma.$queryRaw`SELECT 1`;
  res.json({ ok: true, database: "connected" });
});
app.use("/api/auth", authRouter);
app.use("/api/documents", documentRouter);
app.use("/api/reader", readerRouter);
app.use("/api/annotations", annotationRouter);
app.use("/api/ai", aiRouter);
app.use("/api/search", searchRouter);
app.use("/api/admin", adminRouter);

app.use((error: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error(error);
  if (error instanceof SyntaxError && "body" in error) {
    return res.status(400).json({ message: "Request body must be valid JSON." });
  }

  if (error && typeof error === "object" && "issues" in error && Array.isArray(error.issues)) {
    const issues = error.issues.map((issue: { message?: string; path?: Array<string | number> }) => ({
      message: issue.message ?? "Invalid value.",
      path: issue.path?.join(".") ?? ""
    }));

    return res.status(400).json({
      message: issues[0]?.message ?? "Invalid request.",
      issues
    });
  }

  if (
    error instanceof Prisma.PrismaClientInitializationError ||
    error instanceof Prisma.PrismaClientRustPanicError
  ) {
    return res.status(503).json({ message: "Database is not available. Check DATABASE_URL and run migrations." });
  }

  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code === "P2003") {
      return res.status(400).json({ message: "Related database record was not found." });
    }

    if (error.code === "P2025") {
      return res.status(404).json({ message: "Record not found." });
    }
  }

  res.status(500).json({ message: "Unexpected server error" });
});

const server = app.listen(config.port, () => {
  console.log(`NovaRead API listening on http://localhost:${config.port}`);
});

server.on('error', (err: NodeJS.ErrnoException) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`\n❌ Port ${config.port} is already in use.`);
    console.error(`\nTry one of these solutions:`);
    console.error(`1. Kill the process using port ${config.port}`);
    console.error(`2. Use a different port: PORT=4001 npm run dev -w @novaread/api`);
    console.error(`3. Wait a few seconds and try again (port may be in TIME_WAIT state)\n`);
    process.exit(1);
  }
  throw err;
});
