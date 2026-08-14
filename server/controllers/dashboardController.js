import asyncHandler from "express-async-handler";
import Enrollment from "../models/Enrollment.js";
import Progress from "../models/Progress.js";
import { sendSuccess } from "../utils/apiResponse.js";

// @desc  Student dashboard summary: enrolled courses w/ progress, totals
// @route GET /api/dashboard
export const getStudentDashboard = asyncHandler(async (req, res) => {
  const enrollments = await Enrollment.find({ user: req.user._id })
    .populate("course", "title slug thumbnail category difficulty language")
    .sort({ updatedAt: -1 });

  const totalCourses = enrollments.length;
  const completedCourses = enrollments.filter((e) => e.isCompleted).length;
  const lessonsCompleted = await Progress.countDocuments({ user: req.user._id });

  const recentActivity = await Progress.find({ user: req.user._id })
    .populate("lesson", "title")
    .populate("course", "title slug")
    .sort({ completedAt: -1 })
    .limit(10);

  sendSuccess(res, 200, {
    stats: {
      totalCourses,
      completedCourses,
      inProgressCourses: totalCourses - completedCourses,
      lessonsCompleted,
    },
    enrollments,
    recentActivity,
  });
});

// @desc  Admin dashboard summary
// @route GET /api/dashboard/admin
export const getAdminDashboard = asyncHandler(async (req, res) => {
  const [
    { default: User },
    { default: Course },
    { default: Lesson },
  ] = await Promise.all([
    import("../models/User.js"),
    import("../models/Course.js"),
    import("../models/Lesson.js"),
  ]);

  const [totalUsers, totalStudents, totalCourses, totalLessons, totalEnrollments, completedEnrollments] =
    await Promise.all([
      User.countDocuments(),
      User.countDocuments({ role: "student" }),
      Course.countDocuments(),
      Lesson.countDocuments(),
      Enrollment.countDocuments(),
      Enrollment.countDocuments({ isCompleted: true }),
    ]);

  sendSuccess(res, 200, {
    totalUsers,
    totalStudents,
    totalCourses,
    totalLessons,
    totalEnrollments,
    completionRate:
      totalEnrollments > 0 ? Math.round((completedEnrollments / totalEnrollments) * 100) : 0,
  });
});
