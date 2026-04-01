import Session from "../models/Session.js";

export const getSessionsByCourse = async (req, res) => {
  const { courseId } = req.params;
  const sessions = await Session.find({ courseId }).sort("order");
  res.json(sessions);
};
