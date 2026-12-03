import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { signupSchema } from "@/lib/validations";
import { NextResponse } from "next/server";
import bcrypt from "bcrypt";

export async function POST(request: Request) {
  try {
    const result = signupSchema.safeParse(await request.json().catch(() => null));
    if (!result.success) {
      return NextResponse.json({ success: false, message: result.error.issues[0].message }, { status: 400 });
    }
    const { firstName, lastName, email, password } = result.data;
    const user = await prisma.user.create({
      data: { firstName, lastName, email, password: await bcrypt.hash(password, 10) },
      select: { id: true, firstName: true, lastName: true, email: true },
    });
    return NextResponse.json({ success: true, message: "User created successfully", user });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      return NextResponse.json({ success: false, message: "Email already registered" }, { status: 409 });
    }
    return NextResponse.json({ success: false, message: "Something went wrong" }, { status: 500 });
  }
}
