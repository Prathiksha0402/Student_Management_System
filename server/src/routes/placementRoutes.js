import { Router } from "express";
import { getPlacements, createPlacement, updatePlacement } from "../controllers/placementController.js";
import { protect, authorize } from "../middleware/auth.js";

const router = Router();
router.use(protect);

router.route("/").get(getPlacements).post(authorize("super_admin", "admin"), createPlacement);
router.put("/:id", authorize("super_admin", "admin"), updatePlacement);

export default router;
