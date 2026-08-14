import asyncHandler from "express-async-handler";
import slugify from "slugify";
import Course from "../models/Course.js";
import Module from "../models/Module.js";
import Lesson from "../models/Lesson.js";
import Enrollment from "../models/Enrollment.js";
import { sendSuccess } from "../utils/apiResponse.js";

// @desc  List courses (public) with filtering/search/pagination
// @route GET /api/courses
export const getCourses = asyncHandler(async (req, res) => {
  const { category, difficulty, search, page = 1, limit = 12 } = req.query;
  const filter = { isPublished: true };

  if (category) filter.category = category;
  if (difficulty) filter.difficulty = difficulty;
  if (search) filter.$text = { $search: search };

  const skip = (Number(page) - 1) * Number(limit);
  const [courses, total] = await Promise.all([
    Course.find(filter).sort({ order: 1, createdAt: -1 }).skip(skip).limit(Number(limit)),
    Course.countDocuments(filter),
  ]);

  sendSuccess(res, 200, courses, {
    pagination: { total, page: Number(page), pages: Math.ceil(total / limit) },
  });
});

// @desc  Get single course with modules + lessons (structure only, no full content)
// @route GET /api/courses/:slug
export const getCourseBySlug = asyncHandler(async (req, res) => {
  const course = await Course.findOne({ slug: req.params.slug });
  if (!course) {
    res.status(404);
    throw new Error("Course not found");
  }

  const modules = await Module.find({ course: course._id })
    .sort({ order: 1 })
    .lean();

  const moduleIds = modules.map((m) => m._id);
  const lessons = await Lesson.find({ module: { $in: moduleIds } })
    .select("title slug order module course")
    .sort({ order: 1 })
    .lean();

  const modulesWithLessons = modules.map((m) => ({
    ...m,
    lessons: lessons.filter((l) => String(l.module) === String(m._id)),
  }));

  let enrollment = null;
  if (req.user) {
    enrollment = await Enrollment.findOne({ user: req.user._id, course: course._id });
  }

  sendSuccess(res, 200, { course, modules: modulesWithLessons, enrollment });
});

// @desc  Create course (admin)
// @route POST /api/courses
export const createCourse = asyncHandler(async (req, res) => {
  const { title } = req.body;
  const slug = slugify(title, { lower: true, strict: true });

  const course = await Course.create({
    ...req.body,
    slug,
    createdBy: req.user._id,
  });
  sendSuccess(res, 201, course);
});

// @desc  Update course (admin)
// @route PUT /api/courses/:id
export const updateCourse = asyncHandler(async (req, res) => {
  const updates = { ...req.body };
  if (updates.title) updates.slug = slugify(updates.title, { lower: true, strict: true });

  const course = await Course.findByIdAndUpdate(req.params.id, updates, {
    new: true,
    runValidators: true,
  });
  if (!course) {
    res.status(404);
    throw new Error("Course not found");
  }
  sendSuccess(res, 200, course);
});

// @desc  Delete course (admin) - cascades modules/lessons
// @route DELETE /api/courses/:id
export const deleteCourse = asyncHandler(async (req, res) => {
  const course = await Course.findById(req.params.id);
  if (!course) {
    res.status(404);
    throw new Error("Course not found");
  }

  const modules = await Module.find({ course: course._id });
  const moduleIds = modules.map((m) => m._id);

  await Lesson.deleteMany({ module: { $in: moduleIds } });
  await Module.deleteMany({ course: course._id });
  await Enrollment.deleteMany({ course: course._id });
  await course.deleteOne();

  sendSuccess(res, 200, { message: "Course and all related content deleted" });
});

// @desc  Enroll current user in a course
// @route POST /api/courses/:id/enroll
export const enrollInCourse = asyncHandler(async (req, res) => {
  const course = await Course.findById(req.params.id);
  if (!course) {
    res.status(404);
    throw new Error("Course not found");
  }

  const existing = await Enrollment.findOne({ user: req.user._id, course: course._id });
  if (existing) {
    return sendSuccess(res, 200, existing);
  }

  const enrollment = await Enrollment.create({ user: req.user._id, course: course._id });
  sendSuccess(res, 201, enrollment);
});
