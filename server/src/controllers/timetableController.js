import Timetable from "../models/Timetable.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const getTimetable = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.batch) filter.batch = req.query.batch;
  const slots = await Timetable.find(filter)
    .populate("trainer", "name")
    .sort({ dayOfWeek: 1, startTime: 1 });
  res.json({ success: true, data: slots });
});

export const createSlot = asyncHandler(async (req, res) => {
  const slot = await Timetable.create(req.body);
  res.status(201).json({ success: true, data: slot });
});
