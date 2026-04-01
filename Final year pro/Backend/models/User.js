import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  enrolledCourses: [{ type: mongoose.Schema.Types.ObjectId, ref: "Course" }],
  quizAttempts: [{ type: mongoose.Schema.Types.ObjectId, ref: "QuizAttempt" }],
  medalsEarned: { type: Number, default: 0 },
  totalSavings: { type: Number, default: 0 },
});

const User = mongoose.model("User", userSchema);
export default User;
