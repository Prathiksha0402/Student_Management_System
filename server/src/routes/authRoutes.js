import { Router } from "express";
import { register, login, getMe, updatePassword } from "../controllers/authController.js";
import { protect } from "../middleware/auth.js";
import { authorize } from "../middleware/auth.js";

const router = Router();

router.post("/login", login);
router.post("/register", protect, authorize("super_admin", "admin"), register);
router.get("/me", protect, getMe);
router.put("/password", protect, updatePassword);

export default router;
