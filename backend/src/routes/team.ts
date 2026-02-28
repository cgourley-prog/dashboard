import { Router, Request, Response } from "express";
import { prisma } from "../index";

const router = Router();

router.get("/", async (req: Request, res: Response) => {
  try {
    const team = await prisma.teamMember.findMany({
      include: { assignments: true },
    });
    res.json(team);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch team" });
  }
});

router.post("/", async (req: Request, res: Response) => {
  try {
    const member = await prisma.teamMember.create({ data: req.body });
    res.status(201).json(member);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

router.put("/:id", async (req: Request, res: Response) => {
  try {
    const member = await prisma.teamMember.update({
      where: { id: req.params.id },
      data: req.body,
    });
    res.json(member);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

export default router;
