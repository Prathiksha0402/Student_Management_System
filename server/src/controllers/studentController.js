import Student from "../models/Student.js";
import User from "../models/User.js";
import Fee from "../models/Fee.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { generateStudentId } from "../utils/generateId.js";
import { paginateQuery, paginateResponse } from "../utils/paginate.js";

export const getStudents = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.status) filter.status = req.query.status;
  if (req.query.batch) filter.batch = req.query.batch;
  if (req.query.search) {
    filter.$or = [
      { fullName: new RegExp(req.query.search, "i") },
      { email: new RegExp(req.query.search, "i") },
      { studentId: new RegExp(req.query.search, "i") },
    ];
  }

  const total = await Student.countDocuments(filter);
  const { query, page, limit } = paginateQuery(
    Student.find(filter).populate("courses batch", "name"),
    req
  );
  const students = await query;
  res.json(paginateResponse(students, total, page, limit));
});

export const getStudent = asyncHandler(async (req, res) => {
  const student = await Student.findById(req.params.id)
    .populate("courses batch placement");
  if (!student) {
    res.status(404);
    throw new Error("Student not found");
  }
  res.json({ success: true, data: student });
});

export const createStudent = asyncHandler(async (req, res) => {
  const studentId = await generateStudentId(Student);
  const body = { ...req.body, studentId };
  if (req.files?.photo) body.photo = `/uploads/${req.files.photo[0].filename}`;
  if (req.files?.idProof) body.idProof = `/uploads/${req.files.idProof[0].filename}`;

  const student = await Student.create(body);

  if (req.body.createLogin === "true" && req.body.email && req.body.password) {
    const user = await User.create({
      name: student.fullName,
      email: student.email,
      password: req.body.password,
      role: "student",
      phone: student.mobile,
      studentProfile: student._id,
    });
    student.user = user._id;
    await student.save();
  }

  if (req.body.courseId && req.body.totalFee) {
    await Fee.create({
      student: student._id,
      course: req.body.courseId,
      totalAmount: Number(req.body.totalFee),
      balanceDue: Number(req.body.totalFee),
    });
  }

  res.status(201).json({ success: true, data: student });
});

export const updateStudent = asyncHandler(async (req, res) => {
  let student = await Student.findById(req.params.id);
  if (!student) {
    res.status(404);
    throw new Error("Student not found");
  }
  if (req.files?.photo) req.body.photo = `/uploads/${req.files.photo[0].filename}`;
  if (req.files?.idProof) req.body.idProof = `/uploads/${req.files.idProof[0].filename}`;

  student = await Student.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  res.json({ success: true, data: student });
});

export const deleteStudent = asyncHandler(async (req, res) => {
  const student = await Student.findById(req.params.id);
  if (!student) {
    res.status(404);
    throw new Error("Student not found");
  }
  await student.deleteOne();
  res.json({ success: true, message: "Student removed" });
});
