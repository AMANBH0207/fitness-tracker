import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";

export function loginResponse(user: { id: string; firstName: string; lastName: string; email: string }) {
  const { id, email } = user;
  const token = jwt.sign({ id, email }, process.env.JWT_SECRET!, { expiresIn: "7d" });
  const response = NextResponse.json({
    success: true,
    message: "Login successful.",
    user: { id, email, name: [user.firstName, user.lastName].filter(Boolean).join(" ") },
  });
  response.cookies.set("token", token, {
    httpOnly: true, secure: process.env.NODE_ENV === "production",
    sameSite: "strict", path: "/", maxAge: 7 * 24 * 60 * 60,
  });
  return response;
}
