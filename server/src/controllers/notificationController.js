import Notification from "../models/Notification.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const getNotifications = asyncHandler(async (req, res) => {
  const notifications = await Notification.find({ user: req.user._id }).sort("-createdAt").limit(50);
  const unread = await Notification.countDocuments({ user: req.user._id, isRead: false });
  res.json({ success: true, data: notifications, unread });
});

export const markRead = asyncHandler(async (req, res) => {
  await Notification.updateMany(
    { user: req.user._id, _id: { $in: req.body.ids || [] } },
    { isRead: true }
  );
  if (req.params.id) {
    await Notification.findByIdAndUpdate(req.params.id, { isRead: true });
  }
  res.json({ success: true });
});

export const createNotification = async (userId, title, message, type, link) => {
  return Notification.create({ user: userId, title, message, type, link });
};
