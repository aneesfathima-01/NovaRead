import { Router } from "express";
import { z } from "zod";
import { requireAuth } from "../middleware/auth";
import { runReadingAssistant } from "../services/ai";

const router = Router();
router.use(requireAuth);

router.post("/reading-assistant", async (req, res) => {
  const input = z.object({
    action: z.enum(["summarize", "simplify", "explain", "translate", "study-notes", "flashcards", "question"]),
    text: z.string().min(1),
    language: z.string().default("English")
  }).parse(req.body);

  const output = await runReadingAssistant(input.action, input.text, input.language);
  res.json(output);
});

export { router as aiRouter };
