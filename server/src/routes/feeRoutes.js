import { Router } from "express";
import { getFees, recordPayment, getPayments } from "../controllers/feeController.js";
import { protect, authorize } from "../middleware/auth.js";

const router = Router();
router.use(protect);

router.get("/", getFees);
router.get("/payments", getPayments);
router.post("/pay", authorize("super_admin", "admin"), recordPayment);

export default router;
