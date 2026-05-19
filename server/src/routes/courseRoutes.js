import { Router } from "express";
import {
  getCourses,
  getCourse,
  createCourse,
  updateCourse,
  deleteCourse,
} from "../controllers/courseController.js";
import { protect, authorize } from "../middleware/auth.js";

const router = Router();
router.use(protect);

router.route("/").get(getCourses).post(authorize("super_admin", "admin"), createCourse);
router
  .route("/:id")
  .get(getCourse)
  .put(authorize("super_admin", "admin"), updateCourse)
  .delete(authorize("super_admin", "admin"), deleteCourse);

export default router;
