import Question from "../models/Question.js";

export const getQuestions = async (req, res) => {
  const { courseId } = req.params;

  const all = await Question.find({ courseId });

  const shuffled = all.sort(() => Math.random() - 0.5).slice(0, 37);

  return res.json(shuffled);
};
