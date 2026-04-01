import express from "express";
import { getSessionsByCourse } from "../controllers/sessionController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/:courseId", protect, getSessionsByCourse);

export default router;
