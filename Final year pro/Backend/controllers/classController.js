import ClassSession from "../models/ClassSession.js";

// Auto-create 6 sessions
export const createClassSessions = async (req, res) => {
  try {
    const { courseId } = req.body;
    const userId = req.user.id;

    const sessions = [];

    for (let i = 1; i <= 6; i++) {
      sessions.push({
        user: userId,
        course: courseId,
        sessionNumber: i,
        duration: i % 2 === 0 ? 30 : 15, // alternate durations
      });
    }

    const created = await ClassSession.insertMany(sessions);

    res.json({ message: "Class sessions created", created });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Mark session completed
export const completeSession = async (req, res) => {
  try {
    const { sessionId } = req.body;

    const session = await ClassSession.findById(sessionId);
    session.status = "completed";
    await session.save();

    res.json({ message: "Session completed", session });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
