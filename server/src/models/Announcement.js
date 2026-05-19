import mongoose from "mongoose";

const announcementSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    message: { type: String, required: true },
    category: {
      type: String,
      enum: ["general", "attendance", "fees", "holiday", "exam", "event"],
      default: "general",
    },
    targetRoles: [{ type: String, enum: ["student", "trainer", "admin", "super_admin", "all"] }],
    isPinned: { type: Boolean, default: false },
    eventDate: Date,
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

export default mongoose.model("Announcement", announcementSchema);
