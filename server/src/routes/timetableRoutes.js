import { Router } from "express";
import { getTimetable, createSlot } from "../controllers/timetableController.js";
import { protect, authorize } from "../middleware/auth.js";

const router = Router();
router.use(protect);
router.get("/", getTimetable);
router.post("/", authorize("admin", "super_admin", "trainer"), createSlot);
export default router;
