import Attendance from "../models/Attendance.js";
import Session from "../models/Session.js";
import Student from "../models/Student.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const createSession = asyncHandler(async (req, res) => {
  const session = await Session.create({ ...req.body, trainer: req.user._id });
  res.status(201).json({ success: true, data: session });
});

export const markAttendance = asyncHandler(async (req, res) => {
  const { sessionId, records } = req.body;
  const results = [];
  for (const r of records) {
    const doc = await Attendance.findOneAndUpdate(
      { session: sessionId, student: r.student },
      {
        status: r.status,
        markedBy: req.user._id,
        batch: r.batch,
        adminOverride: req.user.role === "admin" || req.user.role === "super_admin",
      },
      { upsert: true, new: true }
    );
    results.push(doc);
  }
  res.json({ success: true, data: results });
});

export const getStudentAttendance = asyncHandler(async (req, res) => {
  const studentId = req.params.studentId || req.user.studentProfile;
  const records = await Attendance.find({ student: studentId })
    .populate("session", "title date")
    .sort("-createdAt");

  const total = records.length;
  const present = records.filter((r) => r.status === "present" || r.status === "late").length;
  const percentage = total ? Math.round((present / total) * 100) : 0;

  res.json({
    success: true,
    data: records,
    stats: { total, present, percentage, alert: percentage < 75 },
  });
});

export const getSessionAttendance = asyncHandler(async (req, res) => {
  const records = await Attendance.find({ session: req.params.sessionId })
    .populate("student", "fullName studentId");
  res.json({ success: true, data: records });
});
