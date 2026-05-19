import Batch from "../models/Batch.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { paginateQuery, paginateResponse } from "../utils/paginate.js";

export const getBatches = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.status) filter.status = req.query.status;
  if (req.query.course) filter.course = req.query.course;

  const total = await Batch.countDocuments(filter);
  const { query, page, limit } = paginateQuery(
    Batch.find(filter).populate("course trainer", "name").populate("students", "fullName studentId"),
    req
  );
  res.json(paginateResponse(await query, total, page, limit));
});

export const createBatch = asyncHandler(async (req, res) => {
  const batch = await Batch.create(req.body);
  res.status(201).json({ success: true, data: batch });
});

export const updateBatch = asyncHandler(async (req, res) => {
  const batch = await Batch.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!batch) {
    res.status(404);
    throw new Error("Batch not found");
  }
  res.json({ success: true, data: batch });
});

export const deleteBatch = asyncHandler(async (req, res) => {
  const batch = await Batch.findByIdAndDelete(req.params.id);
  if (!batch) {
    res.status(404);
    throw new Error("Batch not found");
  }
  res.json({ success: true, message: "Batch deleted" });
});
