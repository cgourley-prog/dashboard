import { Router, Request, Response } from "express";
import { prisma } from "../index";

const router = Router();

// GET all clients
router.get("/", async (req: Request, res: Response) => {
  try {
    const clients = await prisma.client.findMany({
      include: {
        projects: true,
        invoices: true,
      },
      orderBy: { ltv: "desc" },
    });
    res.json(clients);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch clients" });
  }
});

// GET single client
router.get("/:id", async (req: Request, res: Response) => {
  try {
    const client = await prisma.client.findUnique({
      where: { id: req.params.id },
      include: {
        projects: {
          include: {
            content: true,
            invoices: true,
          },
        },
        invoices: true,
        campaigns: true,
      },
    });
    if (!client) return res.status(404).json({ error: "Client not found" });
    res.json(client);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch client" });
  }
});

// CREATE client
router.post("/", async (req: Request, res: Response) => {
  try {
    const { name, email, phone, website, status, billingAddress, paymentTerms } = req.body;
    const client = await prisma.client.create({
      data: {
        name,
        email,
        phone,
        website,
        status: status || "ACTIVE",
        billingAddress,
        paymentTerms: paymentTerms || "Net 30",
      },
    });
    res.status(201).json(client);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// UPDATE client
router.put("/:id", async (req: Request, res: Response) => {
  try {
    const client = await prisma.client.update({
      where: { id: req.params.id },
      data: req.body,
    });
    res.json(client);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// DELETE client
router.delete("/:id", async (req: Request, res: Response) => {
  try {
    await prisma.client.delete({
      where: { id: req.params.id },
    });
    res.json({ message: "Client deleted" });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

export default router;
