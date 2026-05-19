import mongoose from "mongoose";

const submissionSchema = new mongoose.Schema(
  {
    challenge: { type: mongoose.Schema.Types.ObjectId, ref: "Challenge", required: true },
    student: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true },
    code: String,
    fileUrl: String,
    status: {
      type: String,
      enum: ["pending", "passed", "failed", "needs_revision"],
      default: "pending",
    },
    feedback: String,
    reviewedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    reviewedAt: Date,
  },
  { timestamps: true }
);

export default mongoose.model("Submission", submissionSchema);
