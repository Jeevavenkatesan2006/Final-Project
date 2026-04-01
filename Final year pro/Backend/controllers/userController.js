import User from "../models/User.js";

export const getDashboard = async (req, res) => {
  const user = await User.findById(req.user.id)
    .populate("enrolledCourses")
    .populate("completedCourses")
    .populate("purchases");

  const totalSavings = user.purchases.reduce((sum, p) => sum + p.discount, 0);

  res.json({
    enrolled: user.enrolledCourses.length,
    completed: user.completedCourses.length,
    medals: user.medals,
    purchases: user.purchases,
    totalSavings
  });
};
