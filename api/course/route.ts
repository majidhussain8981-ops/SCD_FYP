import { connectDB } from "@/lib/mongoDB"; // imports lazmi update karna
import Course from "@/models/course";
import { NextResponse } from "next/server";

export async function GET() {
  await connectDB();
  const course = await Course.find();
  return NextResponse.json(course);
}

export async function POST(req: Request) {
  await connectDB();
  const data = await req.json();
  const course = await Course.create(data);
  return NextResponse.json(course);
}
