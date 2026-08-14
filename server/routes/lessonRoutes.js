import express from "express";
import {
  getLesson,
  createLesson,
  updateLesson,
  deleteLesson,
  markLessonComplete,
} from "../controllers/lessonController.js";
import { protect, adminOnly } from "../middleware/auth.js";

const router = express.Router();

router.get("/:id", protect, getLesson);
router.post("/", protect, adminOnly, createLesson);
router.put("/:id", protect, adminOnly, updateLesson);
router.delete("/:id", protect, adminOnly, deleteLesson);
router.post("/:id/complete", protect, markLessonComplete);

export default router;
