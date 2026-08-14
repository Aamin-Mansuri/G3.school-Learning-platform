import asyncHandler from "express-async-handler";
import { validationResult } from "express-validator";

import User from "../models/User.js";
import { generateToken } from "../utils/generateToken.js";
import { sendSuccess } from "../utils/apiResponse.js";

const checkValidation = (req) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    const err = new Error(errors.array()[0].msg);
    err.statusCode = 400;
    throw err;
  }
};

// @desc Register a new student
// @route POST /api/auth/signup
export const signup = asyncHandler(async (req, res) => {
  checkValidation(req);

  const { name, email, password } = req.body;
  const normalizedEmail = email.toLowerCase().trim();

  const existing = await User.findOne({ email: normalizedEmail });

  if (existing) {
    res.status(409);
    throw new Error("An account with this email already exists");
  }

  const user = await User.create({
    name,
    email: normalizedEmail,
    password,
    isEmailVerified: true,
  });

  sendSuccess(res, 201, {
    message: "Account created successfully. Please login.",
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  });
});

// @desc Login
// @route POST /api/auth/login
export const login = asyncHandler(async (req, res) => {
  checkValidation(req);

  const { email, password } = req.body;
  const normalizedEmail = email.toLowerCase().trim();

  const user = await User.findOne({
    email: normalizedEmail,
  }).select("+password");

  if (!user || !(await user.matchPassword(password))) {
    res.status(401);
    throw new Error("Invalid email or password");
  }

  user.lastActiveAt = new Date();
  await user.save();

  const token = generateToken(user._id);

  sendSuccess(res, 200, {
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
    token,
  });
});

// @desc Get logged-in user profile
// @route GET /api/auth/me
export const getMe = asyncHandler(async (req, res) => {
  sendSuccess(res, 200, {
    user: req.user,
  });
});

// @desc Update profile
// @route PUT /api/auth/me
export const updateMe = asyncHandler(async (req, res) => {
  const { name, bio, avatar } = req.body;

  const user = await User.findById(req.user._id);

  if (name) user.name = name;
  if (bio !== undefined) user.bio = bio;
  if (avatar !== undefined) user.avatar = avatar;

  await user.save();

  sendSuccess(res, 200, {
    user,
  });
});
