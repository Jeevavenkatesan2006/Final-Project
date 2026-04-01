import express from "express";
import { createOrder, completePayment } from "../controllers/paymentController.js";
import auth from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/create", auth, createOrder);
router.post("/complete", auth, completePayment);

export default router;
