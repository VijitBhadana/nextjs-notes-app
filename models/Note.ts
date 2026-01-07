import mongoose, { Schema } from "mongoose";

const NoteSchema = new Schema(
  {
    title: { type: String, required: true },
    content: { type: String, required: true },
  },
  { timestamps: true } // 👈 createdAt, updatedAt auto
);

export default mongoose.models.Note || mongoose.model("Note", NoteSchema);
