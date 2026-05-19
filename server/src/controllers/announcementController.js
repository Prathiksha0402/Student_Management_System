import Announcement from "../models/Announcement.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const getAnnouncements = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.category) filter.category = req.query.category;
  const announcements = await Announcement.find(filter)
    .sort({ isPinned: -1, createdAt: -1 })
    .limit(50);
  res.json({ success: true, data: announcements });
});

export const createAnnouncement = asyncHandler(async (req, res) => {
  const doc = await Announcement.create({ ...req.body, createdBy: req.user._id });
  res.status(201).json({ success: true, data: doc });
});
