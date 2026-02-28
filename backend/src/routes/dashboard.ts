import { Router, Request, Response } from "express";
import { prisma } from "../index";

const router = Router();

// Main Dashboard Overview
router.get("/overview", async (req: Request, res: Response) => {
  try {
    // Revenue metrics
    const thisMonth = new Date();
    thisMonth.setDate(1);

    const invoicesPaid = await prisma.invoice.aggregate({
      where: {
        status: "PAID",
        paidDate: {
          gte: thisMonth,
        },
      },
      _sum: { amount: true },
    });

    const invoicesSent = await prisma.invoice.aggregate({
      where: {
        status: "SENT",
        issueDate: {
          gte: thisMonth,
        },
      },
      _sum: { amount: true },
    });

    // Active projects
    const activeProjects = await prisma.project.count({
      where: {
        status: {
          notIn: ["DISCARDED", "SCHEDULED"],
        },
      },
    });

    // At-risk projects (deadline < 7 days)
    const atRiskProjects = await prisma.project.findMany({
      where: {
        deadline: {
          lte: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
          gte: new Date(),
        },
        status: {
          notIn: ["DISCARDED", "SCHEDULED"],
        },
      },
      select: { id: true, title: true, deadline: true },
    });

    // Top clients
    const topClients = await prisma.client.findMany({
      take: 5,
      orderBy: { ltv: "desc" },
      select: { id: true, name: true, ltv: true, status: true },
    });

    // Team workload
    const teamWorkload = await prisma.teamAssignment.groupBy({
      by: ["memberId"],
      _count: { id: true },
    });

    // Ad performance
    const topCampaigns = await prisma.campaign.findMany({
      take: 5,
      orderBy: { roas: "desc" },
      select: { id: true, name: true, platform: true, spend: true, roas: true },
    });

    res.json({
      revenue: {
        thisMonthPaid: invoicesPaid._sum.amount || 0,
        thisMonthInvoiced: (invoicesPaid._sum.amount || 0) + (invoicesSent._sum.amount || 0),
      },
      projects: {
        active: activeProjects,
        atRisk: atRiskProjects.length,
        atRiskList: atRiskProjects,
      },
      topClients,
      teamWorkload,
      topCampaigns,
      timestamp: new Date(),
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch dashboard" });
  }
});

export default router;
