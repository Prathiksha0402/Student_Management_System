import { Router } from "express";
import { getNotifications, markRead } from "../controllers/notificationController.js";
import { protect } from "../middleware/auth.js";

const router = Router();
router.use(protect);
router.get("/", getNotifications);
router.put("/read", markRead);
router.put("/:id/read", markRead);

export default router;
