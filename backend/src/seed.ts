import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database with sample data...");

  // Create sample clients
  const client1 = await prisma.client.upsert({
    where: { name: "Dolphin Pools" },
    update: {},
    create: {
      name: "Dolphin Pools",
      email: "contact@dolphinpools.com",
      phone: "+1-602-555-0001",
      website: "dolphinpools.com",
      status: "ACTIVE",
      ltv: 45000,
      lifetimeSpend: 45000,
      ytdSpend: 12000,
      totalProjects: 6,
      notes: "Pool builder, consistent work",
    },
  });

  const client2 = await prisma.client.upsert({
    where: { name: "Tpac" },
    update: {},
    create: {
      name: "Tpac",
      email: "hello@tpac.com",
      phone: "+1-602-555-0002",
      status: "ACTIVE",
      ltv: 32000,
      lifetimeSpend: 32000,
      ytdSpend: 8000,
      totalProjects: 4,
    },
  });

  const client3 = await prisma.client.upsert({
    where: { name: "Urban Desert Pest Control" },
    update: {},
    create: {
      name: "Urban Desert Pest Control",
      email: "marketing@urbandesertpest.com",
      status: "ACTIVE",
      ltv: 28000,
      lifetimeSpend: 28000,
      ytdSpend: 7000,
      totalProjects: 3,
    },
  });

  console.log("✅ Created 3 sample clients");

  // Create sample projects
  const project1 = await prisma.project.upsert({
    where: { id: "proj-1" },
    update: {},
    create: {
      id: "proj-1",
      title: "Dolphin Pools - Summer Campaign",
      clientId: client1.id,
      status: "IN_PROGRESS",
      budget: 5000,
      actualSpend: 3200,
      deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      startDate: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
    },
  });

  const project2 = await prisma.project.upsert({
    where: { id: "proj-2" },
    update: {},
    create: {
      id: "proj-2",
      title: "Tpac - Product Demo",
      clientId: client2.id,
      status: "CLIENT_REVIEW",
      budget: 3000,
      actualSpend: 2800,
      deadline: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
      startDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    },
  });

  console.log("✅ Created 2 sample projects");

  // Create sample invoices
  await prisma.invoice.upsert({
    where: { invoiceNumber: "INV-001" },
    update: {},
    create: {
      invoiceNumber: "INV-001",
      clientId: client1.id,
      projectId: project1.id,
      amount: 5000,
      status: "PAID",
      issueDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
      dueDate: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
      paidDate: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
    },
  });

  await prisma.invoice.upsert({
    where: { invoiceNumber: "INV-002" },
    update: {},
    create: {
      invoiceNumber: "INV-002",
      clientId: client2.id,
      projectId: project2.id,
      amount: 3000,
      status: "SENT",
      issueDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      dueDate: new Date(Date.now() + 25 * 24 * 60 * 60 * 1000),
    },
  });

  console.log("✅ Created 2 sample invoices");

  // Create sample campaigns
  await prisma.campaign.upsert({
    where: { id: "camp-1" },
    update: {},
    create: {
      id: "camp-1",
      clientId: client1.id,
      name: "Summer Pool Deal - Meta Ads",
      platform: "Meta",
      status: "active",
      startDate: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
      spend: 2500,
      impressions: 125000,
      clicks: 3200,
      conversions: 18,
      roas: 8.5,
      costPerResult: 139,
    },
  });

  await prisma.campaign.upsert({
    where: { id: "camp-2" },
    update: {},
    create: {
      id: "camp-2",
      clientId: client3.id,
      name: "Pest Control - TikTok",
      platform: "TikTok",
      status: "active",
      startDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      spend: 800,
      impressions: 45000,
      clicks: 890,
      conversions: 12,
      roas: 6.2,
      costPerResult: 67,
    },
  });

  console.log("✅ Created 2 sample campaigns");

  // Create sample content
  await prisma.content.upsert({
    where: { id: "content-1" },
    update: {},
    create: {
      id: "content-1",
      projectId: project1.id,
      title: "Dolphin Pools - Before & After",
      platform: "TikTok",
      uploadDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      views: 15400,
      likes: 1240,
      comments: 120,
      shares: 340,
      watchTime: 4200,
      engagementRate: 0.102,
      creator: "Collin UGC",
    },
  });

  console.log("✅ Created 1 sample content");

  console.log("\n✨ Seeding complete! Dashboard now has sample data.");
}

main()
  .catch((e) => {
    console.error("❌ Seeding failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
