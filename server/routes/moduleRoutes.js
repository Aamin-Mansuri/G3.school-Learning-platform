import express from "express";
import { createModule, updateModule, deleteModule } from "../controllers/moduleController.js";
import { protect, adminOnly } from "../middleware/auth.js";

const router = express.Router();

router.post("/", protect, adminOnly, createModule);
router.put("/:id", protect, adminOnly, updateModule);
router.delete("/:id", protect, adminOnly, deleteModule);

export default router;
