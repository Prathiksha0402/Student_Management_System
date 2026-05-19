import Module from "../models/Module.js";
import Progress from "../models/Progress.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const getModules = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.course) filter.course = req.query.course;
  if (req.query.status) filter.status = req.query.status;
  if (req.user.role === "student") filter.status = "published";

  const modules = await Module.find(filter).sort("order").populate("course", "name");
  res.json({ success: true, data: modules });
});

export const createModule = asyncHandler(async (req, res) => {
  const mod = await Module.create({ ...req.body, createdBy: req.user._id });
  res.status(201).json({ success: true, data: mod });
});

export const updateModule = asyncHandler(async (req, res) => {
  const mod = await Module.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!mod) {
    res.status(404);
    throw new Error("Module not found");
  }
  res.json({ success: true, data: mod });
});

export const updateProgress = asyncHandler(async (req, res) => {
  const { moduleId, completionPercentage, completed } = req.body;
  const student = req.user.studentProfile;
  const progress = await Progress.findOneAndUpdate(
    { student, module: moduleId },
    {
      completionPercentage,
      completed: completed || completionPercentage >= 100,
      completedAt: completed ? new Date() : undefined,
      course: req.body.courseId,
    },
    { upsert: true, new: true }
  );
  res.json({ success: true, data: progress });
});

export const getStudentProgress = asyncHandler(async (req, res) => {
  const studentId = req.params.studentId || req.user.studentProfile;
  const progress = await Progress.find({ student: studentId }).populate("module", "title");
  const total = progress.length;
  const completed = progress.filter((p) => p.completed).length;
  const overall = total ? Math.round((completed / total) * 100) : 0;
  res.json({ success: true, data: progress, overall });
});
