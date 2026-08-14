import express from "express";
import {
  getCourses,
  getCourseBySlug,
  createCourse,
  updateCourse,
  deleteCourse,
  enrollInCourse,
} from "../controllers/courseController.js";
import jwt from "jsonwebtoken";
import { protect, adminOnly } from "../middleware/auth.js";
import User from "../models/User.js";

const router = express.Router();

// optional-auth: attaches req.user if a valid token is present, but never blocks the request
const optionalAuth = async (req, res, next) => {
  const header = req.headers.authorization;
  if (header && header.startsWith("Bearer ")) {
    try {
      const decoded = jwt.verify(header.split(" ")[1], process.env.JWT_SECRET);
      req.user = await User.findById(decoded.id);
    } catch {
      // ignore invalid token, proceed unauthenticated
    }
  }
  next();
};

router.get("/", getCourses);
router.get("/:slug", optionalAuth, getCourseBySlug);
router.post("/", protect, adminOnly, createCourse);
router.put("/:id", protect, adminOnly, updateCourse);
router.delete("/:id", protect, adminOnly, deleteCourse);
router.post("/:id/enroll", protect, enrollInCourse);

export default router;
