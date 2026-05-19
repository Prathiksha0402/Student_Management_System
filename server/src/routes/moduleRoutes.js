import { Router } from "express";
import {
  getModules,
  createModule,
  updateModule,
  updateProgress,
  getStudentProgress,
} from "../controllers/moduleController.js";
import { protect, authorize } from "../middleware/auth.js";

const router = Router();
router.use(protect);

router.get("/", getModules);
router.get("/progress/:studentId?", getStudentProgress);
router.post("/", authorize("trainer", "admin", "super_admin"), createModule);
router.put("/:id", authorize("trainer", "admin", "super_admin"), updateModule);
router.post("/progress", authorize("student"), updateProgress);

export default router;
