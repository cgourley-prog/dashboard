import { Router, Request, Response } from "express";
import { prisma } from "../index";

const router = Router();

// GET all projects
router.get("/", async (req: Request, res: Response) => {
  try {
    const projects = await prisma.project.findMany({
      include: {
        client: true,
        content: true,
        assignedTeam: true,
      },
      orderBy: { deadline: "asc" },
    });
    res.json(projects);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch projects" });
  }
});

// GET by status (for Kanban)
router.get("/status/:status", async (req: Request, res: Response) => {
  try {
    const projects = await prisma.project.findMany({
      where: { status: req.params.status },
      include: { client: true, assignedTeam: true },
    });
    res.json(projects);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch projects" });
  }
});

// GET single
router.get("/:id", async (req: Request, res: Response) => {
  try {
    const project = await prisma.project.findUnique({
      where: { id: req.params.id },
      include: {
        client: true,
        content: true,
        assignedTeam: { include: { member: true } },
        invoices: true,
      },
    });
    if (!project) return res.status(404).json({ error: "Project not found" });
    res.json(project);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch project" });
  }
});

// CREATE
router.post("/", async (req: Request, res: Response) => {
  try {
    const project = await prisma.project.create({
      data: req.body,
      include: { client: true },
    });
    res.status(201).json(project);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// UPDATE
router.put("/:id", async (req: Request, res: Response) => {
  try {
    const project = await prisma.project.update({
      where: { id: req.params.id },
      data: req.body,
      include: { client: true },
    });
    res.json(project);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// DELETE
router.delete("/:id", async (req: Request, res: Response) => {
  try {
    await prisma.project.delete({
      where: { id: req.params.id },
    });
    res.json({ message: "Project deleted" });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

export default router;
