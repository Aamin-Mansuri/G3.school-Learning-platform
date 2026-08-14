import express from "express";

import {
  signup,
  login,
  getMe,
  updateMe,
} from "../controllers/authController.js";

import { protect } from "../middleware/auth.js";

import {
  signupValidator,
  loginValidator,
} from "../validators/authValidators.js";

const router = express.Router();

router.post("/signup", signupValidator, signup);
router.post("/login", loginValidator, login);

router.get("/me", protect, getMe);
router.put("/me", protect, updateMe);

export default router;
