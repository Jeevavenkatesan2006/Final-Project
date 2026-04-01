import mongoose from "mongoose";

const purchaseSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  courseId: { type: mongoose.Schema.Types.ObjectId, ref: "Course" },
  amount: Number,
  discount: Number,
  finalAmount: Number,
  purchasedAt: Date
});

export default mongoose.model("Purchase", purchaseSchema);
