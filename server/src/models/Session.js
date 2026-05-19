import mongoose from "mongoose";

const sessionSchema = new mongoose.Schema(
  {
    batch: { type: mongoose.Schema.Types.ObjectId, ref: "Batch", required: true },
    course: { type: mongoose.Schema.Types.ObjectId, ref: "Course", required: true },
    trainer: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    title: { type: String, required: true },
    date: { type: Date, required: true },
    startTime: String,
    endTime: String,
    topic: String,
  },
  { timestamps: true }
);

export default mongoose.model("Session", sessionSchema);
