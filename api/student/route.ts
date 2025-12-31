import { connectDB } from "@/lib/mongoDB";  // imports lazmi update karna
import Student from "@/models/students"; 
import { NextResponse } from "next/server";

export async function GET() {
  await connectDB();
  const students = await Student.find();
  return NextResponse.json(students);
}

export async function POST(req: Request) {
  await connectDB();
  const data = await req.json();
  const student = await Student.create(data);
  return NextResponse.json(student);
}
