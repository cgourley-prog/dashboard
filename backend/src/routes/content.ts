import { Router, Request, Response } from "express";
import { prisma } from "../index";

const router = Router();

router.get("/", async (req: Request, res: Response) => {
  try {
    const content = await prisma.content.findMany({
      include: { project: true },
      orderBy: { uploadDate: "desc" },
    });
    res.json(content);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch content" });
  }
});

router.post("/", async (req: Request, res: Response) => {
  try {
    const content = await prisma.content.create({ data: req.body });
    res.status(201).json(content);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

router.put("/:id", async (req: Request, res: Response) => {
  try {
    const content = await prisma.content.update({
      where: { id: req.params.id },
      data: req.body,
    });
    res.json(content);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

export default router;
