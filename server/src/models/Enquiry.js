import mongoose from "mongoose";

const enquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: String,
    mobile: { type: String, required: true },
    interestedCourses: [{ type: mongoose.Schema.Types.ObjectId, ref: "Course" }],
    source: {
      type: String,
      enum: ["walk-in", "website", "referral", "social_media"],
      default: "walk-in",
    },
    status: {
      type: String,
      enum: ["new", "follow-up", "converted", "not_interested"],
      default: "new",
    },
    followUpDate: Date,
    notes: String,
    assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    convertedStudent: { type: mongoose.Schema.Types.ObjectId, ref: "Student" },
  },
  { timestamps: true }
);

export default mongoose.model("Enquiry", enquirySchema);
