import express from "express";
import {
  createClassSessions,
  completeSession,
} from "../controllers/classController.js";

import auth from "../middleware/authMiddleware.js";

const router = express.Router();

// Create 6 sessions automatically after purchase
router.post("/create", auth, createClassSessions);

// Mark one session completed
router.post("/complete", auth, completeSession);

export default router;
