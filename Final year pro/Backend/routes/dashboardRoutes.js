import express from "express";
import User from "../models/User.js";
import QuizAttempt from "../models/QuizAttempt.js";

const router = express.Router();

// Fetch Dashboard Data by User ID
router.get("/:userId", async (req, res) => {
  try {
    const { userId } = req.params;

    const user = await User.findById(userId)
      .populate("enrolledCourses")
      .populate("quizAttempts");

    if (!user) return res.status(404).json({ message: "User not found" });

    const dashboardData = {
      enrolledCourses: user.enrolledCourses.length,
      quizAttempts: user.quizAttempts.length,
      medalsEarned: user.medalsEarned,
      totalSavings: user.totalSavings,
      courses: user.enrolledCourses,
      quizPerformance: user.quizAttempts.map((q) => ({
        course: q.course,
        score: q.score,
      })),
    };

    res.json(dashboardData);
  } catch (error) {
    console.error("Error fetching dashboard:", error);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
