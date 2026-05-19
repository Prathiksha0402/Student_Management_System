import jwt from "jsonwebtoken";

export const signToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || "7d",
  });

export const sendTokenResponse = (user, statusCode, res) => {
  const token = signToken(user._id);
  const userData = user.toObject ? user.toObject() : { ...user };
  delete userData.password;

  res.status(statusCode).json({
    success: true,
    token,
    user: userData,
  });
};
