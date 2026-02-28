import { Router, Request, Response } from "express";
import { prisma } from "../index";

const router = Router();

router.get("/", async (req: Request, res: Response) => {
  try {
    const campaigns = await prisma.campaign.findMany({
      include: { client: true },
      orderBy: { roas: "desc" },
    });
    res.json(campaigns);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch campaigns" });
  }
});

router.post("/", async (req: Request, res: Response) => {
  try {
    const campaign = await prisma.campaign.create({ data: req.body });
    res.status(201).json(campaign);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

router.put("/:id", async (req: Request, res: Response) => {
  try {
    const campaign = await prisma.campaign.update({
      where: { id: req.params.id },
      data: req.body,
    });
    res.json(campaign);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

export default router;
