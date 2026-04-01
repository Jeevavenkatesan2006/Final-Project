import mongoose from "mongoose";

const sessionSchema = new mongoose.Schema({
  courseId: { type: mongoose.Schema.Types.ObjectId, ref: "Course" },
  title: String,
  videoUrl: String,
  duration: Number,
  order: Number
});

export default mongoose.model("Session", sessionSchema);
