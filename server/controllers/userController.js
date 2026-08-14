import asyncHandler from "express-async-handler";
import User from "../models/User.js";
import { sendSuccess } from "../utils/apiResponse.js";

// @desc  List all users (admin) with pagination/search
// @route GET /api/users
export const getUsers = asyncHandler(async (req, res) => {
  const { search, role, page = 1, limit = 20 } = req.query;
  const filter = {};
  if (role) filter.role = role;
  if (search) {
    filter.$or = [
      { name: { $regex: search, $options: "i" } },
      { email: { $regex: search, $options: "i" } },
    ];
  }

  const skip = (Number(page) - 1) * Number(limit);
  const [users, total] = await Promise.all([
    User.find(filter).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
    User.countDocuments(filter),
  ]);

  sendSuccess(res, 200, users, {
    pagination: { total, page: Number(page), pages: Math.ceil(total / limit) },
  });
});

// @desc  Update a user's role (admin)
// @route PUT /api/users/:id/role
export const updateUserRole = asyncHandler(async (req, res) => {
  const { role } = req.body;
  if (!["student", "admin"].includes(role)) {
    res.status(400);
    throw new Error("Role must be 'student' or 'admin'");
  }

  if (String(req.params.id) === String(req.user._id) && role !== "admin") {
    res.status(400);
    throw new Error("You cannot remove your own admin access");
  }

  const user = await User.findByIdAndUpdate(req.params.id, { role }, { new: true });
  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }
  sendSuccess(res, 200, user);
});

// @desc  Delete a user (admin)
// @route DELETE /api/users/:id
export const deleteUser = asyncHandler(async (req, res) => {
  if (String(req.params.id) === String(req.user._id)) {
    res.status(400);
    throw new Error("You cannot delete your own account");
  }

  const user = await User.findByIdAndDelete(req.params.id);
  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }
  sendSuccess(res, 200, { message: "User deleted" });
});
