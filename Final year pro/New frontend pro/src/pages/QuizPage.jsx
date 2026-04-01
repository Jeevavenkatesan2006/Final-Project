// src/pages/QuizPage.jsx
/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

// QUESTION BANK IMPORTS
import { ai_ml_questions } from "../data/questions/ai_ml_questions";
import { mern_questions } from "../data/questions/mern_questions";
import { ds_questions } from "../data/questions/data_science_questions";
import { cyber_questions } from "../data/questions/cybersecurity_questions";
import { cloud_questions } from "../data/questions/cloud_questions";
import { blockchain_questions } from "../data/questions/blockchain_questions";
import { reactnative_questions } from "../data/questions/reactnative_questions";
import { uiux_questions } from "../data/questions/uiux_questions";
import { python_automation_questions } from "../data/questions/python_automation_questions";
import { genai_questions } from "../data/questions/genai_questions";

// MAP COURSE ID TO BANK
const questionBanks = {
  1: ai_ml_questions,
  2: mern_questions,
  3: ds_questions,
  4: cyber_questions,
  5: cloud_questions,
  6: blockchain_questions,
  7: reactnative_questions,
  8: uiux_questions,
  9: python_automation_questions,
  10: genai_questions,
};

// ONE HALF-MARK QUESTION
const HALF_MARK_INDEX = 12;

export default function QuizPage() {
  const { courseId } = useParams();
  const navigate = useNavigate();

  const [questions, setQuestions] = useState([]);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [fade, setFade] = useState(false);

  const selectedBank = questionBanks[courseId];

  const shuffle = (arr) => [...arr].sort(() => Math.random() - 0.5);

  // LOAD 37 QUESTIONS
  useEffect(() => {
    if (!selectedBank) return;
    const q = shuffle(selectedBank.questions).slice(0, 37);

    setQuestions(q);

    // Entry fade animation
    setTimeout(() => setFade(true), 100);
  }, [selectedBank]);

  const next = () => {
    if (!selected) return;

    const correct = questions[index].answer;

    if (selected === correct) {
      if (index === HALF_MARK_INDEX) {
        setScore((s) => s + 1);
      } else {
        setScore((s) => s + 2);
      }
    }

    setSelected(null);
    setFade(false);

    // LAST QUESTION → SUBMIT
    if (index === 36) {
      return navigate("/quiz-result", {
        state: { score, courseId },
      });
    }

    // NEXT QUESTION DELAY + ANIMATION
    setTimeout(() => {
      setIndex((i) => i + 1);
      setFade(true);
    }, 150);
  };

  if (!selectedBank)
    return <div className="p-10 text-center text-red-600 text-xl">Invalid Course</div>;

  if (questions.length === 0)
    return (
      <div className="p-10 text-center text-gray-600 text-xl animate-pulse">
        Loading Questions…
      </div>
    );

  const q = questions[index];

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-100 to-sky-200 py-10 px-6">

      {/* QUIZ CARD */}
      <div
        className={`max-w-3xl mx-auto bg-white p-8 shadow-2xl rounded-2xl transform transition-all duration-500 ${
          fade ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
        }`}
      >
        {/* QUESTION HEADER */}
        <h2 className="text-xl font-bold mb-4 text-gray-800">
          Question {index + 1} / 37
        </h2>

        <p className="text-gray-900 text-lg font-semibold mb-6 leading-relaxed">
          {q.question}
        </p>

        {/* OPTIONS */}
        {q.options.map((opt) => (
          <button
            key={opt}
            onClick={() => setSelected(opt)}
            className={`
              block w-full p-4 mb-3 rounded-xl border transition-all text-left
              ${
                selected === opt
                  ? "bg-blue-600 text-white border-blue-700 scale-[1.02] shadow-lg"
                  : "bg-gray-50 hover:bg-gray-100 hover:scale-[1.01]"
              }
            `}
          >
            {opt}
          </button>
        ))}

        {/* NEXT BUTTON */}
        <button
          onClick={next}
          className="mt-6 w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl text-lg font-bold shadow-lg hover:scale-105 hover:shadow-xl active:scale-95 transition-all"
        >
          {index === 36 ? "Finish Quiz" : "Next Question"}
        </button>
      </div>
    </div>
  );
}
