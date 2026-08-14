import asyncHandler from "express-async-handler";
import Module from "../models/Module.js";
import Lesson from "../models/Lesson.js";
import { sendSuccess } from "../utils/apiResponse.js";

// @desc  Create module (admin)
// @route POST /api/modules
export const createModule = asyncHandler(async (req, res) => {
  const module = await Module.create(req.body);
  sendSuccess(res, 201, module);
});

// @desc  Update module (admin)
// @route PUT /api/modules/:id
export const updateModule = asyncHandler(async (req, res) => {
  const module = await Module.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!module) {
    res.status(404);
    throw new Error("Module not found");
  }
  sendSuccess(res, 200, module);
});

// @desc  Delete module (admin) - cascades lessons
// @route DELETE /api/modules/:id
export const deleteModule = asyncHandler(async (req, res) => {
  const module = await Module.findById(req.params.id);
  if (!module) {
    res.status(404);
    throw new Error("Module not found");
  }
  await Lesson.deleteMany({ module: module._id });
  await module.deleteOne();
  sendSuccess(res, 200, { message: "Module and its lessons deleted" });
});
