import Course from "../models/Course.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { paginateQuery, paginateResponse } from "../utils/paginate.js";

export const getCourses = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.status) filter.status = req.query.status;
  if (req.query.category) filter.category = req.query.category;
  if (req.query.search) filter.name = new RegExp(req.query.search, "i");

  const total = await Course.countDocuments(filter);
  const { query, page, limit } = paginateQuery(
    Course.find(filter).populate("assignedTrainer", "name email"),
    req
  );
  res.json(paginateResponse(await query, total, page, limit));
});

export const getCourse = asyncHandler(async (req, res) => {
  const course = await Course.findById(req.params.id).populate("assignedTrainer", "name email");
  if (!course) {
    res.status(404);
    throw new Error("Course not found");
  }
  res.json({ success: true, data: course });
});

export const createCourse = asyncHandler(async (req, res) => {
  const course = await Course.create(req.body);
  res.status(201).json({ success: true, data: course });
});

export const updateCourse = asyncHandler(async (req, res) => {
  const course = await Course.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!course) {
    res.status(404);
    throw new Error("Course not found");
  }
  res.json({ success: true, data: course });
});

export const deleteCourse = asyncHandler(async (req, res) => {
  const course = await Course.findByIdAndUpdate(
    req.params.id,
    { status: "archived" },
    { new: true }
  );
  if (!course) {
    res.status(404);
    throw new Error("Course not found");
  }
  res.json({ success: true, data: course });
});
