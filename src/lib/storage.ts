import crypto from "crypto";
import fs from "fs/promises";
import os from "os";
import path from "path";

export interface StoredInquiry {
  id: string;
  fullName: string;
  email: string;
  company: string | null;
  websiteUrl: string | null;
  service: string;
  budget: string;
  timeline: string;
  description: string;
  sourcePage: string;
  status: string;
  ipHash: string | null;
  createdAt: string;
}

function getFallbackFilePath(): string {
  if (process.env.VERCEL) {
    return path.join(os.tmpdir(), "aipaya-inquiries.json");
  }
  return path.join(process.cwd(), "data", "inquiries.json");
}

async function readFallbackInquiries(): Promise<StoredInquiry[]> {
  const filePath = getFallbackFilePath();
  try {
    const raw = await fs.readFile(filePath, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeFallbackInquiries(items: StoredInquiry[]): Promise<void> {
  const filePath = getFallbackFilePath();
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, JSON.stringify(items, null, 2), "utf8");
}

export async function saveInquiry(input: {
  fullName: string;
  email: string;
  company?: string;
  websiteUrl?: string;
  service: string;
  budget: string;
  timeline: string;
  description: string;
  sourcePage: string;
  ipHash: string;
}): Promise<{ record: StoredInquiry; persistence: "postgresql" | "local-store" }> {
  const now = new Date().toISOString();
  const id = `inq_${crypto.randomBytes(8).toString("hex")}`;

  // If DATABASE_URL is configured and Prisma client is generated, persist to PostgreSQL
  if (process.env.DATABASE_URL) {
    try {
      const prismaMod = await import("@prisma/client");
      const prisma = new prismaMod.PrismaClient();
      try {
        const created = await prisma.inquiry.create({
          data: {
            fullName: input.fullName,
            email: input.email,
            company: input.company || null,
            websiteUrl: input.websiteUrl || null,
            service: input.service,
            budget: input.budget,
            timeline: input.timeline,
            description: input.description,
            sourcePage: input.sourcePage,
            status: "new",
            ipHash: input.ipHash,
          },
        });
        return {
          persistence: "postgresql",
          record: {
            ...created,
            createdAt: created.createdAt.toISOString(),
          },
        };
      } finally {
        await prisma.$disconnect();
      }
    } catch (err) {
      console.error("[AIPaya Storage] PostgreSQL write failed, falling back:", err);
    }
  }

  const record: StoredInquiry = {
    id,
    fullName: input.fullName,
    email: input.email,
    company: input.company || null,
    websiteUrl: input.websiteUrl || null,
    service: input.service,
    budget: input.budget,
    timeline: input.timeline,
    description: input.description,
    sourcePage: input.sourcePage,
    status: "new",
    ipHash: input.ipHash,
    createdAt: now,
  };

  const existing = await readFallbackInquiries();
  // Basic duplicate guard within 5 minutes for identical email + description
  const duplicate = existing.find(
    (item) =>
      item.email.toLowerCase() === record.email.toLowerCase() &&
      item.description === record.description &&
      Date.now() - new Date(item.createdAt).getTime() < 5 * 60 * 1000
  );
  if (duplicate) {
    return { record: duplicate, persistence: "local-store" };
  }

  existing.unshift(record);
  await writeFallbackInquiries(existing);
  return { record, persistence: "local-store" };
}

export async function listInquiries(filterService?: string): Promise<StoredInquiry[]> {
  if (process.env.DATABASE_URL) {
    try {
      const prismaMod = await import("@prisma/client");
      const prisma = new prismaMod.PrismaClient();
      try {
        const rows = await prisma.inquiry.findMany({
          where: filterService ? { service: filterService } : undefined,
          orderBy: { createdAt: "desc" },
          take: 100,
        });
        return rows.map((r) => ({ ...r, createdAt: r.createdAt.toISOString() }));
      } finally {
        await prisma.$disconnect();
      }
    } catch (err) {
      console.error("[AIPaya Storage] PostgreSQL read failed, falling back:", err);
    }
  }

  const items = await readFallbackInquiries();
  return filterService ? items.filter((i) => i.service === filterService) : items;
}

