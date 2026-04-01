import Assignment from "../models/Assignment.js";

export const evaluateAssignment = async (req, res) => {
  const { assignmentId, answers } = req.body;

  const assignment = await Assignment.findById(assignmentId);
  let score = 0;

  assignment.questions.forEach((q, i) => {
    if (q.correctAnswer === answers[i]) score++;
  });

  res.json({
    score,
    percentage: (score / assignment.questions.length) * 100
  });
};
