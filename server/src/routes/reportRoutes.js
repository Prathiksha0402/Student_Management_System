import { Router } from "express";
import { getDashboardStats } from "../controllers/reportController.js";
import { protect, authorize } from "../middleware/auth.js";

const router = Router();
router.use(protect);
router.get("/dashboard", authorize("super_admin", "admin"), getDashboardStats);

export default router;
