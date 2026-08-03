import { NextResponse } from "next/server";

import { connectDB } from "@/lib/mongodb";
import Guest from "@/models/Guest";

export async function POST(req: Request) {
  await connectDB();

  const body = await req.json();

  const guest = await Guest.create({
    ...body,
    confirmedAt: new Date(),
  });

  return NextResponse.json({
    success: true,
    guest,
  });
}