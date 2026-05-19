import { Router } from "express";
import {
  getStudents,
  getStudent,
  createStudent,
  updateStudent,
  deleteStudent,
} from "../controllers/studentController.js";
import { protect, authorize } from "../middleware/auth.js";
import { upload } from "../middleware/upload.js";

const router = Router();

router.use(protect);

router
  .route("/")
  .get(authorize("super_admin", "admin", "trainer"), getStudents)
  .post(
    authorize("super_admin", "admin"),
    upload.fields([{ name: "photo", maxCount: 1 }, { name: "idProof", maxCount: 1 }]),
    createStudent
  );

router
  .route("/:id")
  .get(getStudent)
  .put(
    authorize("super_admin", "admin"),
    upload.fields([{ name: "photo", maxCount: 1 }, { name: "idProof", maxCount: 1 }]),
    updateStudent
  )
  .delete(authorize("super_admin", "admin"), deleteStudent);

export default router;
