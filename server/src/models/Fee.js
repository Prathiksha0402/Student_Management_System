import mongoose from "mongoose";

const feeSchema = new mongoose.Schema(
  {
    student: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true },
    course: { type: mongoose.Schema.Types.ObjectId, ref: "Course", required: true },
    totalAmount: { type: Number, required: true },
    paidAmount: { type: Number, default: 0 },
    balanceDue: { type: Number, default: 0 },
    installmentPlan: { type: Boolean, default: false },
    installments: [
      {
        amount: Number,
        dueDate: Date,
        status: { type: String, enum: ["pending", "paid", "overdue"], default: "pending" },
      },
    ],
    nextDueDate: Date,
    status: {
      type: String,
      enum: ["pending", "partial", "paid", "overdue"],
      default: "pending",
    },
  },
  { timestamps: true }
);

feeSchema.pre("save", function (next) {
  this.balanceDue = Math.max(0, this.totalAmount - this.paidAmount);
  if (this.balanceDue === 0) this.status = "paid";
  else if (this.paidAmount > 0) this.status = "partial";
  else if (this.nextDueDate && new Date() > this.nextDueDate) this.status = "overdue";
  next();
});

export default mongoose.model("Fee", feeSchema);
