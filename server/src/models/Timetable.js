import mongoose from "mongoose";

const timetableSchema = new mongoose.Schema(
  {
    batch: { type: mongoose.Schema.Types.ObjectId, ref: "Batch", required: true },
    dayOfWeek: {
      type: String,
      enum: ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday"],
      required: true,
    },
    startTime: { type: String, required: true },
    endTime: { type: String, required: true },
    subject: { type: String, required: true },
    trainer: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    room: String,
    type: { type: String, enum: ["lecture", "lab", "workshop"], default: "lecture" },
  },
  { timestamps: true }
);

export default mongoose.model("Timetable", timetableSchema);
