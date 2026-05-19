import { Router } from "express";
import {
  getChallenges,
  createChallenge,
  submitChallenge,
  reviewSubmission,
  getSubmissions,
} from "../controllers/challengeController.js";
import { protect, authorize } from "../middleware/auth.js";
import { upload } from "../middleware/upload.js";

const router = Router();
router.use(protect);

router.get("/", getChallenges);
router.get("/submissions", getSubmissions);
router.post("/", authorize("trainer", "admin", "super_admin"), createChallenge);
router.post("/:id/submit", authorize("student"), upload.single("file"), submitChallenge);
router.put(
  "/submissions/:submissionId/review",
  authorize("trainer", "admin", "super_admin"),
  reviewSubmission
);

export default router;
