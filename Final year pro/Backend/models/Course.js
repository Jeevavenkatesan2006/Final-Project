import mongoose from "mongoose";

const courseSchema = new mongoose.Schema({
  title: String,
  description: String,
  price: Number,
  totalDuration: Number,
  sessions: [{ type: mongoose.Schema.Types.ObjectId, ref: "Session" }],
  assignment: { type: mongoose.Schema.Types.ObjectId, ref: "Assignment" },
  quiz: { type: mongoose.Schema.Types.ObjectId, ref: "Quiz" }
});

export default mongoose.model("Course", courseSchema);
