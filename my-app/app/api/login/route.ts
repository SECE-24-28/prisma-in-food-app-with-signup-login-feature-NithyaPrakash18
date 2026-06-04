import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/db";
import bcrypt from "bcryptjs";

export async function POST(req: NextRequest) {
  const { email, password } = await req.json();

  try {
    const user = await prisma.user.findUnique({ where: { email } });

    if (!user || !(await bcrypt.compare(password, user.password)))
      return NextResponse.json({ message: "Invalid email or password" }, { status: 401 });

    return NextResponse.json({ message: "Login successful!", user: { id: user.id, username: user.username, email: user.email } });
  } catch {
    return NextResponse.json({ message: "Login failed" }, { status: 500 });
  }
}
