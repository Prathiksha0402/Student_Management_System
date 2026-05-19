import mongoose from "mongoose";

const placementSchema = new mongoose.Schema(
  {
    student: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true },
    companyName: String,
    role: String,
    packageAmount: Number,
    stipend: Number,
    startDate: Date,
    placementType: {
      type: String,
      enum: ["full-time", "internship", "contract"],
    },
    status: {
      type: String,
      enum: ["placed", "seeking", "not_applicable"],
      default: "seeking",
    },
    notes: String,
  },
  { timestamps: true }
);

export default mongoose.model("Placement", placementSchema);
