import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import { prisma } from "@/lib/prisma";

export async function requireUser() {
  const cookieStore = await cookies();

  const token = cookieStore.get("token")?.value;

  if (!token) {
    throw new Error("Unauthorized");
  }

  let id: string;
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET!);
    if (typeof payload === "string" || typeof payload.id !== "string") {
      throw new Error("Invalid session");
    }
    id = payload.id;
  } catch {
    throw new Error("Unauthorized");
  }

  const user = await prisma.user.findUnique({
    where: {
      id,
    },
    include: {
      goal: true,
    },
  });

  if (!user) {
    throw new Error("Unauthorized");
  }

  return user;
}