import { connectDB } from "@/lib/mongodb";
import Note from "@/models/Note";
import { NextResponse } from "next/server";

// UPDATE
export async function PUT(
  req: Request,
  { params }: { params: { id: string } }
) {
  await connectDB();
  const data = await req.json();
  const note = await Note.findByIdAndUpdate(params.id, data, { new: true });
  return NextResponse.json(note);
}

// DELETE
export async function DELETE(
  req: Request,
  { params }: { params: { id: string } }
) {
  await connectDB();
  await Note.findByIdAndDelete(params.id);
  return NextResponse.json({ success: true });
}
