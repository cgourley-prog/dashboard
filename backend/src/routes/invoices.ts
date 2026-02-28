import { Router, Request, Response } from "express";
import { prisma } from "../index";

const router = Router();

router.get("/", async (req: Request, res: Response) => {
  try {
    const invoices = await prisma.invoice.findMany({
      include: { client: true, project: true },
      orderBy: { dueDate: "asc" },
    });
    res.json(invoices);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch invoices" });
  }
});

router.post("/", async (req: Request, res: Response) => {
  try {
    const invoice = await prisma.invoice.create({ data: req.body });
    res.status(201).json(invoice);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

router.put("/:id", async (req: Request, res: Response) => {
  try {
    const invoice = await prisma.invoice.update({
      where: { id: req.params.id },
      data: req.body,
    });
    res.json(invoice);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

export default router;
