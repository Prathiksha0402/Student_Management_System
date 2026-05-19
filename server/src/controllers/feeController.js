import Fee from "../models/Fee.js";
import Payment from "../models/Payment.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const getFees = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.student) filter.student = req.query.student;
  if (req.query.status) filter.status = req.query.status;

  const fees = await Fee.find(filter)
    .populate("student", "fullName studentId email")
    .populate("course", "name totalFee")
    .sort("-createdAt");
  res.json({ success: true, data: fees });
});

export const recordPayment = asyncHandler(async (req, res) => {
  const { feeId, amount, method, transactionId, notes } = req.body;
  const fee = await Fee.findById(feeId).populate("student");
  if (!fee) {
    res.status(404);
    throw new Error("Fee record not found");
  }

  const receiptNumber = `RCP-${Date.now()}`;
  const payment = await Payment.create({
    fee: fee._id,
    student: fee.student._id,
    amount: Number(amount),
    method,
    transactionId,
    notes,
    receiptNumber,
    receivedBy: req.user._id,
  });

  fee.paidAmount += Number(amount);
  await fee.save();

  res.status(201).json({ success: true, data: payment, fee });
});

export const getPayments = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.student) filter.student = req.query.student;
  const payments = await Payment.find(filter)
    .populate("student", "fullName studentId")
    .sort("-createdAt");
  res.json({ success: true, data: payments });
});
