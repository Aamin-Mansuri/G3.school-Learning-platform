import express from "express";
import { getStudentDashboard, getAdminDashboard } from "../controllers/dashboardController.js";
import { protect, adminOnly } from "../middleware/auth.js";

const router = express.Router();

router.get("/", protect, getStudentDashboard);
router.get("/admin", protect, adminOnly, getAdminDashboard);

export default router;
