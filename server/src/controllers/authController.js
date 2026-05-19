import User from "../models/User.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { sendTokenResponse } from "../utils/token.js";

export const register = asyncHandler(async (req, res) => {
  const { name, email, password, role, phone } = req.body;
  const exists = await User.findOne({ email });
  if (exists) {
    res.status(400);
    throw new Error("Email already registered");
  }
  const user = await User.create({ name, email, password, role, phone });
  sendTokenResponse(user, 201, res);
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    res.status(400);
    throw new Error("Email and password required");
  }
  const user = await User.findOne({ email }).select("+password");
  if (!user || !(await user.comparePassword(password))) {
    res.status(401);
    throw new Error("Invalid credentials");
  }
  if (!user.isActive) {
    res.status(403);
    throw new Error("Account deactivated");
  }
  user.password = undefined;
  sendTokenResponse(user, 200, res);
});

export const getMe = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id)
    .populate("studentProfile")
    .select("-password");
  res.json({ success: true, user });
});

export const updatePassword = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).select("+password");
  const { currentPassword, newPassword } = req.body;
  if (!(await user.comparePassword(currentPassword))) {
    res.status(401);
    throw new Error("Current password incorrect");
  }
  user.password = newPassword;
  await user.save();
  sendTokenResponse(user, 200, res);
});
