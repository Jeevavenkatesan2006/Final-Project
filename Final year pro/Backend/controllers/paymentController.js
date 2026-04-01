import Order from "../models/Order.js";
import Payment from "../models/Payment.js";
import User from "../models/User.js";
import Course from "../models/Course.js";
import { nanoid } from "nanoid";

// ========== CREATE ORDER ==========
export const createOrder = async (req, res) => {
  try {
    const { courseId, finalPrice, discount, paymentMethod } = req.body;

    const order = await Order.create({
      user: req.user.id,
      course: courseId,
      price: finalPrice + discount,
      discount,
      finalPrice,
      paymentMethod,
      status: "pending",
    });

    return res.json({ message: "Order created", order });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

// ========== COMPLETE PAYMENT ==========
export const completePayment = async (req, res) => {
  try {
    const { orderId, paymentMethod } = req.body;

    const order = await Order.findById(orderId);
    if (!order) return res.status(404).json({ message: "Order not found" });

    const payment = await Payment.create({
      orderId,
      amount: order.finalPrice,
      method: paymentMethod,
      status: "success",
      transactionId: nanoid(10),
    });

    order.status = "paid";
    order.paymentMethod = paymentMethod;
    await order.save();

    // auto-enroll the course
    const user = await User.findById(order.user);
    if (!user.enrolledCourses.includes(order.course)) {
      user.enrolledCourses.push(order.course);
    }
    await user.save();

    res.json({
      message: "Payment successful",
      payment,
      order,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
