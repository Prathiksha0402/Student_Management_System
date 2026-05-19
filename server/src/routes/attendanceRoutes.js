import { Router } from "express";
import {
  createSession,
  markAttendance,
  getStudentAttendance,
  getSessionAttendance,
} from "../controllers/attendanceController.js";
import { protect, authorize } from "../middleware/auth.js";

const router = Router();
router.use(protect);

router.post("/sessions", authorize("trainer", "admin", "super_admin"), createSession);
router.post("/mark", authorize("trainer", "admin", "super_admin"), markAttendance);
router.get("/student/:studentId?", getStudentAttendance);
router.get("/session/:sessionId", authorize("trainer", "admin", "super_admin"), getSessionAttendance);

export default router;
