import mongoose from "mongoose";

const progressSchema = new mongoose.Schema(
  {
    student: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true },
    module: { type: mongoose.Schema.Types.ObjectId, ref: "Module", required: true },
    course: { type: mongoose.Schema.Types.ObjectId, ref: "Course", required: true },
    completed: { type: Boolean, default: false },
    completionPercentage: { type: Number, default: 0, min: 0, max: 100 },
    completedAt: Date,
  },
  { timestamps: true }
);

progressSchema.index({ student: 1, module: 1 }, { unique: true });

export default mongoose.model("Progress", progressSchema);
