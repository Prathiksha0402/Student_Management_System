import { Router } from "express";
import {
  issueCertificate,
  verifyCertificate,
  getCertificates,
} from "../controllers/certificateController.js";
import { protect, authorize } from "../middleware/auth.js";

const router = Router();

router.get("/verify/:id", verifyCertificate);

router.use(protect);
router.get("/", getCertificates);
router.post("/issue", authorize("admin", "super_admin"), issueCertificate);

export default router;
