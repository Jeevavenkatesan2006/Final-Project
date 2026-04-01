import mongoose from "mongoose";

const assignmentSchema = new mongoose.Schema({
  courseId: { type: mongoose.Schema.Types.ObjectId, ref: "Course" },
  questions: [{
    question: String,
    options: [String],
    correctAnswer: Number
  }]
});

export default mongoose.model("Assignment", assignmentSchema);
