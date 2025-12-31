import { connectDB } from "@/lib/mongoDB";
import Admin from "@/models/admin";
import { NextResponse } from "next/server";

export async function GET() {
  await connectDB();
  const admin = await Admin.find()
    .populate("studentId")
    .populate("courseId");

  return NextResponse.json(admin);
}

export async function POST(req: Request) {
  await connectDB();
  const data = await req.json();
  const newAdmin = await Admin.create(data);
  return NextResponse.json(newAdmin);
}