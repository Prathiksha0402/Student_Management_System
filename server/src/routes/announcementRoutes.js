import { Router } from "express";
import { getAnnouncements, createAnnouncement } from "../controllers/announcementController.js";
import { protect, authorize } from "../middleware/auth.js";

const router = Router();
router.get("/", protect, getAnnouncements);
router.post("/", protect, authorize("admin", "super_admin", "trainer"), createAnnouncement);
export default router;
