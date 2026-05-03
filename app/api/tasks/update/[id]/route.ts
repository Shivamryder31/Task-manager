import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Task from "@/models/Task";

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();

    const { id } = await context.params;

    const body = await req.json();

    await Task.findByIdAndUpdate(
      id,
      body,
      { returnDocument: "after" }
    );

    const tasks = await Task.find().sort({ createdAt: -1 });

    return NextResponse.json({ success: true, tasks });

  } catch (err: any) {
    return NextResponse.json(
      { message: err.message },
      { status: 500 }
    );
  }
}