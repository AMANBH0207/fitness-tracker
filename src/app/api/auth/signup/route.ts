import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import bcrypt from "bcrypt";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {firstName, lastName, email, password} = body|| {};

    console.log(body);

    if (!firstName || !lastName || !email || !password) {
  return NextResponse.json(
    {
      success: false,
      message: "All fields are required",
    },
    { status: 400 }
  );
}

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (!emailRegex.test(email)) {
  return NextResponse.json(
    {
      success: false,
      message: "Invalid email address",
    },
    { status: 400 }
  );
}

const existingUser = await prisma.user.findUnique({
  where: {
    email,
  },
});

if (existingUser) {
  return NextResponse.json(
    {
      success: false,
      message: "Email already registered",
    },
    { status: 409 }
  );
}

if (password.length < 6) {
  return NextResponse.json(
    {
      success: false,
      message: "Password must be at least 6 characters",
    },
    { status: 400 }
  );
}

const hashedPassword = await bcrypt.hash(password, 10);

const user = await prisma.user.create({
  data: {
    firstName,
    lastName,
    email,
    password: hashedPassword,
  },
});

  return NextResponse.json({
  success: true,
  message: "User created successfully",
  user: {
    id: user.id,
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
  },
});


  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong",
      },
      {
        status: 500,
      }
    );
  }
}