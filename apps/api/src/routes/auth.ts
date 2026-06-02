import { Router } from "express";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { Prisma } from "@prisma/client";
import { prisma } from "@novaread/database";
import { requireAuth, signToken, type AuthenticatedRequest } from "../middleware/auth";

const router = Router();

const credentials = z.object({
  email: z.string().trim().toLowerCase().email("Enter a valid email address."),
  password: z.string().min(8, "Password must be at least 8 characters."),
  name: z.string().trim().min(2, "Name must be at least 2 characters.").optional()
});

router.post("/signup", async (req, res) => {
  const input = credentials.extend({ name: z.string().min(2) }).parse(req.body);
  const passwordHash = await bcrypt.hash(input.password, 12);

  try {
    const user = await prisma.user.create({
      data: {
        email: input.email,
        name: input.name,
        passwordHash,
        preferences: { create: {} }
      },
      select: { id: true, email: true, name: true, role: true }
    });

    res.status(201).json({ user, token: signToken({ id: user.id, role: user.role }) });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      return res.status(409).json({ message: "An account with this email already exists." });
    }

    throw error;
  }
});

router.post("/login", async (req, res) => {
  const input = credentials.omit({ name: true }).parse(req.body);
  const user = await prisma.user.findUnique({ where: { email: input.email } });

  if (!user?.passwordHash || !(await bcrypt.compare(input.password, user.passwordHash))) {
    return res.status(401).json({ message: "Invalid email or password" });
  }

  res.json({
    user: { id: user.id, email: user.email, name: user.name, role: user.role },
    token: signToken({ id: user.id, role: user.role })
  });
});

router.post("/forgot-password", async (req, res) => {
  z.object({ email: z.string().email() }).parse(req.body);
  res.json({ message: "Password reset email queued when mail provider is configured." });
});

router.get("/me", requireAuth, async (req: AuthenticatedRequest, res) => {
  const user = await prisma.user.findUnique({
    where: { id: req.user!.id },
    select: { id: true, email: true, name: true, role: true, preferences: true }
  });
  res.json({ user });
});

export { router as authRouter };
