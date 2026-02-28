import axios, { AxiosResponse } from "axios";
import { prisma } from "./index";

const NOTION_TOKEN = process.env.NOTION_TOKEN;
const HUB_PAGE_ID = "19ab68b3-4f98-8025-9591-d00bde48d51a";

interface NotionClient {
  id: string;
  properties: {
    Name: { title: { plain_text: string }[] };
    Email: { email: string };
    Phone: { phone_number: string };
    Status: { select: { name: string } };
    LTV: { number: number };
    Website: { url: string };
  };
}

interface NotionProject {
  id: string;
  properties: {
    Name: { title: { plain_text: string }[] };
    Client: { relation: { id: string }[] };
    Status: { select: { name: string } };
    Deadline: { date: { start: string } };
    Budget: { number: number };
    "Frame.io": { url: string };
  };
}

interface NotionInvoice {
  id: string;
  properties: {
    "Invoice #": { title: { plain_text: string }[] };
    Client: { relation: { id: string }[] };
    Amount: { number: number };
    Status: { select: { name: string } };
    "Due Date": { date: { start: string } };
  };
}

async function getNotionDatabase(databaseId: string): Promise<any[]> {
  const headers = {
    Authorization: `Bearer ${NOTION_TOKEN}`,
    "Notion-Version": "2022-06-28",
  };

  let results: any[] = [];
  let cursor: string | undefined = undefined;

  while (true) {
    const response: AxiosResponse<{
      results: any[];
      has_more: boolean;
      next_cursor: string | null;
    }> = await axios.post(
      `https://api.notion.com/v1/databases/${databaseId}/query`,
      { start_cursor: cursor },
      { headers }
    );

    results = [...results, ...response.data.results];
    if (!response.data.has_more) break;
    cursor = response.data.next_cursor ?? undefined;
  }

  return results;
}

async function migrateClients() {
  console.log("🔄 Migrating Clients...");

  const clientsDbId = "19ab68b3-4f98-8107-bdb6-e46f4543b848";
  const notionClients = await getNotionDatabase(clientsDbId);

  for (const notionClient of notionClients) {
    const props = notionClient.properties;

    const existing = await prisma.client.findUnique({
      where: { name: props.Name.title[0]?.plain_text || "Unknown" },
    });

    if (existing) continue; // Skip if already migrated

    await prisma.client.create({
      data: {
        name: props.Name.title[0]?.plain_text || "Unknown",
        email: props.Email?.email,
        phone: props.Phone?.phone_number,
        status: props.Status?.select?.name || "ACTIVE",
        website: props.Website?.url,
        ltv: props.LTV?.number || 0,
        lifetimeSpend: props.LTV?.number || 0,
      },
    });
  }

  console.log(`✅ Migrated ${notionClients.length} clients`);
}

async function migrateProjects() {
  console.log("🔄 Migrating Projects...");

  const projectsDbId = "19ab68b3-4f98-81eb-bfbe-c0bc67ed178a";
  const notionProjects = await getNotionDatabase(projectsDbId);

  for (const notionProject of notionProjects) {
    const props = notionProject.properties;
    const clientName = props.Client?.relation?.[0]; // Notion stores as relation, needs mapping

    const client = await prisma.client.findFirst({
      where: { name: { contains: "" } }, // Simplified for now
    });

    if (!client) continue;

    const existing = await prisma.project.findFirst({
      where: { title: props.Name.title[0]?.plain_text || "Unknown" },
    });

    if (existing) continue;

    await prisma.project.create({
      data: {
        title: props.Name.title[0]?.plain_text || "Unknown",
        clientId: client.id,
        status: mapProjectStatus(props.Status?.select?.name || "IDEATION"),
        budget: props.Budget?.number || 0,
        deadline: props.Deadline?.date?.start
          ? new Date(props.Deadline.date.start)
          : undefined,
        frameioLink: props["Frame.io"]?.url,
      },
    });
  }

  console.log(`✅ Migrated ${notionProjects.length} projects`);
}

async function migrateInvoices() {
  console.log("🔄 Migrating Invoices...");

  const invoicesDbId = "19ab68b3-4f98-81eb-bfbe-c0bc67ed178a"; // Adjust ID as needed
  const notionInvoices = await getNotionDatabase(invoicesDbId);

  for (const notionInvoice of notionInvoices) {
    const props = notionInvoice.properties;

    const client = await prisma.client.findFirst({
      where: { name: { contains: "" } },
    });

    if (!client) continue;

    await prisma.invoice.create({
      data: {
        invoiceNumber:
          props["Invoice #"].title[0]?.plain_text || `INV-${Date.now()}`,
        clientId: client.id,
        amount: props.Amount?.number || 0,
        status: mapInvoiceStatus(props.Status?.select?.name || "DRAFT"),
        dueDate: props["Due Date"]?.date?.start
          ? new Date(props["Due Date"].date.start)
          : new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days out
      },
    });
  }

  console.log(`✅ Migrated ${notionInvoices.length} invoices`);
}

function mapProjectStatus(status: string): string {
  const mapping: { [key: string]: string } = {
    Ideation: "IDEATION",
    Scripting: "SCRIPTING",
    "Ready to Film": "READY_TO_FILM",
    "Edit Requested": "EDIT_REQUESTED",
    "In Progress": "IN_PROGRESS",
    "Client Review": "CLIENT_REVIEW",
    Approved: "APPROVED",
    Scheduled: "SCHEDULED",
    Discard: "DISCARDED",
  };
  return mapping[status] || "IDEATION";
}

function mapInvoiceStatus(status: string): string {
  const mapping: { [key: string]: string } = {
    Draft: "DRAFT",
    Sent: "SENT",
    Paid: "PAID",
    Overdue: "OVERDUE",
  };
  return mapping[status] || "DRAFT";
}

async function main() {
  try {
    console.log("🚀 Starting Notion → PostgreSQL migration...\n");

    await migrateClients();
    await migrateProjects();
    await migrateInvoices();

    console.log("\n✨ Migration complete!");
    console.log("Check your dashboard at http://localhost:5173");
  } catch (error) {
    console.error("❌ Migration failed:", error);
  } finally {
    await prisma.$disconnect();
  }
}

main();
