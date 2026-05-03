import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Task from "@/models/Task";

export async function GET(
  req: Request,
  context: { params: Promise<{ id: string }> } 
) {
  try {
    await connectDB();

    const { id } = await context.params; 

    const task = await Task.findById(id);

    return NextResponse.json({ success: true, task });

  } catch (err: any) {
    return NextResponse.json(
      { message: err.message },
      { status: 500 }
    );
  }
}