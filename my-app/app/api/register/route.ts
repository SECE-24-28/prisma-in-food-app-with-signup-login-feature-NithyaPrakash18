import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/db";
import bcrypt from "bcryptjs";

export async function POST(req: NextRequest) {
  const { username, email, password } = await req.json();

  try {
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing)
      return NextResponse.json({ message: "Email already registered" }, { status: 400 });

    const hashed = await bcrypt.hash(password, 10);
    await prisma.user.create({ data: { username, email, password: hashed } });

    return NextResponse.json({ message: "Registered successfully!" });
  } catch {
    return NextResponse.json({ message: "Registration failed" }, { status: 500 });
  }
}
