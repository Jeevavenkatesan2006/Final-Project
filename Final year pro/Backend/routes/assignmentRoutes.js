import express from "express";
import { evaluateAssignment } from "../controllers/assignmentController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/evaluate", protect, evaluateAssignment);

export default router;
