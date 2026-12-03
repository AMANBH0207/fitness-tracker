import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";

const url = process.env.DATABASE_URL ? new URL(process.env.DATABASE_URL) : undefined;
if (url?.searchParams.get("sslaccept") === "strict" || url?.hostname.endsWith(".tidbcloud.com")) {
  url.searchParams.set("ssl", "true");
  if (!url.searchParams.has("connectTimeout")) url.searchParams.set("connectTimeout", "10000");
}
const adapter = new PrismaMariaDb(url?.href || {
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

const globalForPrisma = globalThis as {
  prisma?: PrismaClient;
};

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    adapter,
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
