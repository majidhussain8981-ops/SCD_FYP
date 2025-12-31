import { connectDB } from "@/lib/mongoDB"; 
import Attendance from "@/models/attendance";
import { NextResponse } from "next/server";

export async function GET() {
  await connectDB();
  const attendance = await Attendance.find()
    .populate("studentId")
    .populate("courseId");

  return NextResponse.json(attendance);
}

export async function POST(req: Request) {
  await connectDB();
  const data = await req.json();
  const record = await Attendance.create(data);
  return NextResponse.json(record);
}
