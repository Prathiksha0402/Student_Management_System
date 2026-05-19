import mongoose from "mongoose";

const moduleSchema = new mongoose.Schema(
  {
    course: { type: mongoose.Schema.Types.ObjectId, ref: "Course", required: true },
    batch: { type: mongoose.Schema.Types.ObjectId, ref: "Batch" },
    title: { type: String, required: true },
    description: String,
    order: { type: Number, default: 0 },
    resources: [{ title: String, url: String, type: String }],
    videos: [{ title: String, url: String, duration: String }],
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    status: {
      type: String,
      enum: ["draft", "published"],
      default: "draft",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Module", moduleSchema);
