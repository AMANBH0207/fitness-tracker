import { NextResponse } from "next/server";
import { getDashboard } from "@/lib/dashboard";

export async function GET() {
  try {
    return NextResponse.json(await getDashboard());
  } catch (error) {
    if (error instanceof Error && error.message === "Unauthorized") {
      return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
    }
    console.error("Dashboard API Error:", error);
    return NextResponse.json({ success: false, message: "Internal Server Error" }, { status: 500 });
  }
}
