import { Router } from "express";
import { getBatches, createBatch, updateBatch, deleteBatch } from "../controllers/batchController.js";
import { protect, authorize } from "../middleware/auth.js";

const router = Router();
router.use(protect);

router.route("/").get(getBatches).post(authorize("super_admin", "admin"), createBatch);
router
  .route("/:id")
  .put(authorize("super_admin", "admin"), updateBatch)
  .delete(authorize("super_admin", "admin"), deleteBatch);

export default router;
