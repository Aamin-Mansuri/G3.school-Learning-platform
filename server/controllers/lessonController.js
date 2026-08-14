import asyncHandler from "express-async-handler";
import slugify from "slugify";
import Lesson from "../models/Lesson.js";
import Progress from "../models/Progress.js";
import Enrollment from "../models/Enrollment.js";
import Module from "../models/Module.js";
import { sendSuccess } from "../utils/apiResponse.js";

// @desc  Get a single lesson (full content) + next/prev + completion state
// @route GET /api/lessons/:id
export const getLesson = asyncHandler(async (req, res) => {
  const lesson = await Lesson.findById(req.params.id);
  if (!lesson) {
    res.status(404);
    throw new Error("Lesson not found");
  }

  const siblings = await Lesson.find({ module: lesson.module })
    .select("_id title slug order")
    .sort({ order: 1 });

  const idx = siblings.findIndex((s) => String(s._id) === String(lesson._id));
  const prev = idx > 0 ? siblings[idx - 1] : null;
  const next = idx < siblings.length - 1 ? siblings[idx + 1] : null;

  let completed = false;
  if (req.user) {
    completed = !!(await Progress.findOne({ user: req.user._id, lesson: lesson._id }));
  }

  sendSuccess(res, 200, { lesson, prev, next, completed });
});

// @desc  Create lesson (admin)
// @route POST /api/lessons
export const createLesson = asyncHandler(async (req, res) => {
  const { title } = req.body;
  const slug = slugify(title, { lower: true, strict: true });
  const lesson = await Lesson.create({ ...req.body, slug });
  sendSuccess(res, 201, lesson);
});

// @desc  Update lesson (admin)
// @route PUT /api/lessons/:id
export const updateLesson = asyncHandler(async (req, res) => {
  const updates = { ...req.body };
  if (updates.title) updates.slug = slugify(updates.title, { lower: true, strict: true });

  const lesson = await Lesson.findByIdAndUpdate(req.params.id, updates, {
    new: true,
    runValidators: true,
  });
  if (!lesson) {
    res.status(404);
    throw new Error("Lesson not found");
  }
  sendSuccess(res, 200, lesson);
});

// @desc  Delete lesson (admin)
// @route DELETE /api/lessons/:id
export const deleteLesson = asyncHandler(async (req, res) => {
  const lesson = await Lesson.findByIdAndDelete(req.params.id);
  if (!lesson) {
    res.status(404);
    throw new Error("Lesson not found");
  }
  await Progress.deleteMany({ lesson: lesson._id });
  sendSuccess(res, 200, { message: "Lesson deleted" });
});

// @desc  Mark a lesson as complete for the current user, recalculates course %
// @route POST /api/lessons/:id/complete
export const markLessonComplete = asyncHandler(async (req, res) => {
  const lesson = await Lesson.findById(req.params.id);
  if (!lesson) {
    res.status(404);
    throw new Error("Lesson not found");
  }

  await Progress.updateOne(
    { user: req.user._id, lesson: lesson._id },
    { $setOnInsert: { user: req.user._id, course: lesson.course, lesson: lesson._id } },
    { upsert: true }
  );

  // Recalculate enrollment progress percentage
  const moduleIds = (await Module.find({ course: lesson.course }).select("_id")).map((m) => m._id);
  const totalLessons = await Lesson.countDocuments({ module: { $in: moduleIds } });
  const completedLessons = await Progress.countDocuments({
    user: req.user._id,
    course: lesson.course,
  });

  const progressPercent = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;
  const isCompleted = progressPercent >= 100;

  const enrollment = await Enrollment.findOneAndUpdate(
    { user: req.user._id, course: lesson.course },
    {
      progressPercent,
      isCompleted,
      ...(isCompleted ? { completedAt: new Date() } : {}),
    },
    { new: true, upsert: true }
  );

  sendSuccess(res, 200, { progressPercent, isCompleted, enrollment });
});
