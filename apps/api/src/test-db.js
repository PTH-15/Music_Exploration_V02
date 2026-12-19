import { prisma } from "./config/db.js";

const result = await prisma.$queryRaw`SELECT 1 AS ok`;
console.log("DB connected:", result);
await prisma.$disconnect();