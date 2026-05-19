import Student from "../models/Student.js";
import Payment from "../models/Payment.js";
import Fee from "../models/Fee.js";
import Attendance from "../models/Attendance.js";
import Course from "../models/Course.js";
import Enquiry from "../models/Enquiry.js";
import Placement from "../models/Placement.js";
import Certificate from "../models/Certificate.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const getDashboardStats = asyncHandler(async (req, res) => {
  const [
    totalStudents,
    activeStudents,
    totalCourses,
    pendingFeesAgg,
    recentAdmissions,
    revenueAgg,
    enquiries,
    placements,
    certificates,
  ] = await Promise.all([
    Student.countDocuments(),
    Student.countDocuments({ status: "active" }),
    Course.countDocuments({ status: "active" }),
    Fee.aggregate([
      { $match: { balanceDue: { $gt: 0 } } },
      { $group: { _id: null, total: { $sum: "$balanceDue" } } },
    ]),
    Student.find().sort("-createdAt").limit(5).select("fullName studentId admissionDate status"),
    Payment.aggregate([
      {
        $group: {
          _id: { $month: "$createdAt" },
          revenue: { $sum: "$amount" },
        },
      },
    ]),
    Enquiry.countDocuments({ status: "new" }),
    Placement.countDocuments({ status: "placed" }),
    Certificate.countDocuments({ status: "issued" }),
  ]);

  const attendanceRecords = await Attendance.find().limit(500);
  const present = attendanceRecords.filter((a) => a.status !== "absent").length;
  const attendanceRate =
    attendanceRecords.length > 0
      ? Math.round((present / attendanceRecords.length) * 100)
      : 0;

  const courseEnrollments = await Student.aggregate([
    { $unwind: "$courses" },
    { $group: { _id: "$courses", count: { $sum: 1 } } },
    { $lookup: { from: "courses", localField: "_id", foreignField: "_id", as: "course" } },
    { $unwind: "$course" },
    { $project: { name: "$course.name", count: 1 } },
  ]);

  res.json({
    success: true,
    data: {
      totalStudents,
      activeStudents,
      totalCourses,
      pendingFees: pendingFeesAgg[0]?.total || 0,
      revenueByMonth: revenueAgg,
      attendanceRate,
      recentAdmissions,
      courseEnrollments,
      newEnquiries: enquiries,
      placements,
      certificatesIssued: certificates,
    },
  });
});
