import Placement from "../models/Placement.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const getPlacements = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.status) filter.status = req.query.status;
  const placements = await Placement.find(filter).populate("student", "fullName studentId email");
  res.json({ success: true, data: placements });
});

export const createPlacement = asyncHandler(async (req, res) => {
  const placement = await Placement.create(req.body);
  res.status(201).json({ success: true, data: placement });
});

export const updatePlacement = asyncHandler(async (req, res) => {
  const placement = await Placement.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!placement) {
    res.status(404);
    throw new Error("Placement not found");
  }
  res.json({ success: true, data: placement });
});
