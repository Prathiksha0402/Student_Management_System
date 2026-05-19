import mongoose from "mongoose";

const courseSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    category: { type: String, required: true },
    description: String,
    duration: String,
    totalFee: { type: Number, required: true, min: 0 },
    assignedTrainer: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    status: {
      type: String,
      enum: ["active", "upcoming", "archived"],
      default: "active",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Course", courseSchema);
