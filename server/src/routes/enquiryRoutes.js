import { Router } from "express";
import {
  getEnquiries,
  createEnquiry,
  updateEnquiry,
  convertEnquiry,
} from "../controllers/enquiryController.js";
import { protect, authorize } from "../middleware/auth.js";

const router = Router();

router.post("/", createEnquiry);

router.use(protect);
router.get("/", authorize("super_admin", "admin"), getEnquiries);
router.put("/:id", authorize("super_admin", "admin"), updateEnquiry);
router.post("/:id/convert", authorize("super_admin", "admin"), convertEnquiry);

export default router;
