import mongoose from "mongoose";

const classSessionSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    course: { type: mongoose.Schema.Types.ObjectId, ref: "Course" },

    sessionNumber: Number,
    duration: {
      type: Number, // minute duration 15 or 30
      default: 30,
    },

    status: {
      type: String,
      enum: ["completed", "pending"],
      default: "pending",
    },
  },
  { timestamps: true }
);

export default mongoose.model("ClassSession", classSessionSchema);
