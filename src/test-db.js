import { prisma } from "./lib/prisma.js";

try {
  await prisma.$connect();

  console.log("Database connected successfully!");

  const users = await prisma.user.findMany();

  console.log("Users:", users);
} catch (error) {
  console.error("Database connection failed:", error);
} finally {
  await prisma.$disconnect();
}