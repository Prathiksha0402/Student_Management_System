import Enquiry from "../models/Enquiry.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { paginateQuery, paginateResponse } from "../utils/paginate.js";

export const getEnquiries = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.status) filter.status = req.query.status;
  const total = await Enquiry.countDocuments(filter);
  const { query, page, limit } = paginateQuery(
    Enquiry.find(filter).populate("interestedCourses", "name"),
    req
  );
  res.json(paginateResponse(await query, total, page, limit));
});

export const createEnquiry = asyncHandler(async (req, res) => {
  const enquiry = await Enquiry.create(req.body);
  res.status(201).json({ success: true, data: enquiry });
});

export const updateEnquiry = asyncHandler(async (req, res) => {
  const enquiry = await Enquiry.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!enquiry) {
    res.status(404);
    throw new Error("Enquiry not found");
  }
  res.json({ success: true, data: enquiry });
});

export const convertEnquiry = asyncHandler(async (req, res) => {
  const enquiry = await Enquiry.findById(req.params.id);
  if (!enquiry) {
    res.status(404);
    throw new Error("Enquiry not found");
  }
  enquiry.status = "converted";
  enquiry.convertedStudent = req.body.studentId;
  await enquiry.save();
  res.json({ success: true, data: enquiry });
});
