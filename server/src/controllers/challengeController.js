import Challenge from "../models/Challenge.js";
import Submission from "../models/Submission.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const getChallenges = asyncHandler(async (req, res) => {
  const filter = { isActive: true };
  if (req.query.course) filter.course = req.query.course;
  if (req.query.batch) filter.batch = req.query.batch;
  const challenges = await Challenge.find(filter).populate("createdBy", "name").sort("-createdAt");
  res.json({ success: true, data: challenges });
});

export const createChallenge = asyncHandler(async (req, res) => {
  const challenge = await Challenge.create({ ...req.body, createdBy: req.user._id });
  res.status(201).json({ success: true, data: challenge });
});

export const submitChallenge = asyncHandler(async (req, res) => {
  const body = {
    challenge: req.params.id,
    student: req.user.studentProfile,
    code: req.body.code,
  };
  if (req.file) body.fileUrl = `/uploads/${req.file.filename}`;
  const submission = await Submission.create(body);
  res.status(201).json({ success: true, data: submission });
});

export const reviewSubmission = asyncHandler(async (req, res) => {
  const submission = await Submission.findByIdAndUpdate(
    req.params.submissionId,
    {
      status: req.body.status,
      feedback: req.body.feedback,
      reviewedBy: req.user._id,
      reviewedAt: new Date(),
    },
    { new: true }
  );
  res.json({ success: true, data: submission });
});

export const getSubmissions = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.challenge) filter.challenge = req.query.challenge;
  if (req.query.student) filter.student = req.query.student;
  const submissions = await Submission.find(filter)
    .populate("student challenge", "fullName studentId title");
  res.json({ success: true, data: submissions });
});
