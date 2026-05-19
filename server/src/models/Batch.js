import mongoose from "mongoose";

const batchSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    course: { type: mongoose.Schema.Types.ObjectId, ref: "Course", required: true },
    trainer: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    schedule: String,
    timing: String,
    startDate: Date,
    endDate: Date,
    maxStudents: { type: Number, default: 30 },
    students: [{ type: mongoose.Schema.Types.ObjectId, ref: "Student" }],
    status: {
      type: String,
      enum: ["active", "upcoming", "completed"],
      default: "upcoming",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Batch", batchSchema);
