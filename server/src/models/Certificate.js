import mongoose from "mongoose";

const certificateSchema = new mongoose.Schema(
  {
    certificateId: { type: String, unique: true, required: true },
    student: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true },
    course: { type: mongoose.Schema.Types.ObjectId, ref: "Course", required: true },
    issuedDate: { type: Date, default: Date.now },
    qrCodeData: String,
    pdfUrl: String,
    status: {
      type: String,
      enum: ["issued", "pending", "revoked"],
      default: "pending",
    },
    issuedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

export default mongoose.model("Certificate", certificateSchema);
