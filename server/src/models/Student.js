import mongoose from "mongoose";

const studentSchema = new mongoose.Schema(
  {
    studentId: { type: String, unique: true, required: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    fullName: { type: String, required: true, trim: true },
    dob: Date,
    gender: { type: String, enum: ["male", "female", "other"] },
    mobile: { type: String, required: true },
    email: { type: String, required: true, lowercase: true },
    address: String,
    photo: String,
    idProof: String,
    courses: [{ type: mongoose.Schema.Types.ObjectId, ref: "Course" }],
    batch: { type: mongoose.Schema.Types.ObjectId, ref: "Batch" },
    admissionDate: { type: Date, default: Date.now },
    status: {
      type: String,
      enum: ["active", "completed", "dropped"],
      default: "active",
    },
    placement: { type: mongoose.Schema.Types.ObjectId, ref: "Placement" },
  },
  { timestamps: true }
);

studentSchema.index({ fullName: "text", email: "text", studentId: "text" });

export default mongoose.model("Student", studentSchema);
