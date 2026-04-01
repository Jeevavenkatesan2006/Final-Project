import Quiz from "../models/Quiz.js";

export const evaluateQuiz = async (req, res) => {
  const { quizId, answers } = req.body;

  const quiz = await Quiz.findById(quizId);

  let score = 0;

  quiz.questions.forEach((q, i) => {
    if (q.correctAnswer === answers[i]) score++;
  });

  res.json({
    score,
    percentage: (score / quiz.questions.length) * 100
  });
};
