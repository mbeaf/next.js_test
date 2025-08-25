import { PrismaClient } from "@prisma/client";
const globalFormPrisma = global as unknown as { prisma: PrismaClient };
