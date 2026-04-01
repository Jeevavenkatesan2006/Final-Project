// src/pages/QuizResult.jsx
/* eslint-disable no-unused-vars */
import React, { useEffect, useRef, useState } from "react";
import { useLocation, Link, useNavigate } from "react-router-dom";
import gsap from "gsap";
import { courses } from "../data/courses";

export default function QuizResult() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const medalRef = useRef(null);
  const boxRef = useRef(null);

  const [showPayment, setShowPayment] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  if (!state || state.score === undefined) {
    return <div className="p-10 text-center text-red-600">Invalid Result</div>;
  }

  const { score, courseId } = state;
  const course = courses.find((c) => Number(c.id) === Number(courseId));
  if (!course)
    return <div className="p-10 text-center text-red-600">Course Not Found</div>;

  const price = Number(course.price.replace(/[^0-9]/g, ""));

  // DISCOUNT RULES
  let medal = "None";
  let medalIcon = "🎖️";
  let discount = 0;

  if (score >= 70) {
    medal = "Gold";
    medalIcon = "🥇";
    discount = 3000;
  } else if (score >= 60) {
    medal = "Silver";
    medalIcon = "🥈";
    discount = 2000;
  } else if (score >= 50) {
    medal = "Bronze";
    medalIcon = "🥉";
    discount = 1000;
  } else if (score <= 30) {
    medal = "Beginner";
    medalIcon = "🎗️";
    discount = 300;
  }

  const finalPrice = Math.max(price - discount, 0);

  // GSAP
  useEffect(() => {
    gsap.fromTo(
      medalRef.current,
      { scale: 0, opacity: 0, rotate: -180 },
      { scale: 1, opacity: 1, rotate: 0, duration: 1, ease: "back.out(1.7)" }
    );

    gsap.fromTo(
      boxRef.current,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, delay: 0.3 }
    );
  }, []);

  return (
    <div className="min-h-screen bg-sky-50 py-16 px-6">

      <div
        ref={boxRef}
        className="max-w-3xl mx-auto bg-white p-10 rounded-2xl shadow-2xl text-center"
      >
        <div
          ref={medalRef}
          className={`mx-auto w-40 h-40 rounded-full flex items-center justify-center text-4xl font-bold shadow-xl ${
            medal === "Gold"
              ? "bg-yellow-400"
              : medal === "Silver"
              ? "bg-gray-400"
              : medal === "Bronze"
              ? "bg-orange-500"
              : "bg-red-600"
          } text-white`}
        >
          {medalIcon}
        </div>

        <h1 className="text-4xl font-extrabold mt-6 text-gray-900">
          Score: {score} / 75
        </h1>

        <p className="text-gray-700 text-lg mt-2 font-semibold">
          Medal Earned: <span className="text-blue-700">{medal} {medalIcon}</span>
        </p>

        <p className="text-green-600 text-xl font-bold mt-2">
          Discount Earned: ₹{discount}
        </p>

        <div className="mt-8 bg-blue-50 p-6 rounded-xl shadow-inner">
          <p className="text-gray-700 text-lg">
            Original Price: <b>₹{price}</b>
          </p>
          <p className="text-green-700 text-2xl font-extrabold mt-1">
            Final Price: ₹{finalPrice}
          </p>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">

          <Link
            to={`/course/${courseId}`}
            className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-bold"
          >
            Back to Course
          </Link>

          {/* PURCHASE BUTTON */}
          <button
            onClick={() => setShowPayment(true)}
            className="px-10 py-3 rounded-lg font-bold text-lg
              bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500
              text-white shadow-xl transition-all
              hover:scale-105 hover:shadow-2xl active:scale-95"
          >
            💳 Purchase Course
          </button>

          <Link
            to="/quiz"
            className="px-8 py-3 bg-gray-700 text-white rounded-lg hover:bg-gray-800 transition font-bold"
          >
            Retake Quiz
          </Link>
        </div>
      </div>

      {/* PAYMENT POPUP */}
      {showPayment && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">

          <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-2xl text-center animate-popup">

            <h2 className="text-2xl font-bold mb-2">Complete Your Purchase</h2>
            <p className="text-gray-700 mb-6">
              Pay <b>₹{finalPrice}</b> using any method:
            </p>

            <div className="space-y-4">
              {["GPay", "PhonePe", "Paytm", "Credit / Debit Card"].map((m) => (
                <button
                  key={m}
                  onClick={() => {
                    setShowPayment(false);
                    setShowSuccess(true);
                  }}
                  className="w-full py-3 rounded-lg bg-gray-100 hover:bg-gray-200 font-semibold transition"
                >
                  {m}
                </button>
              ))}
            </div>

            <button
              onClick={() => setShowPayment(false)}
              className="mt-6 text-red-600 font-bold hover:underline"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* SUCCESS SCREEN */}
      {showSuccess && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-white p-10 rounded-2xl shadow-2xl text-center max-w-md">

            <h1 className="text-3xl font-bold text-green-600 mb-4">
              🎉 Payment Successful!
            </h1>

            <p className="text-gray-700 text-lg">
              You successfully purchased:
            </p>

            <p className="text-blue-600 font-bold text-xl mt-2">
              {course.title}
            </p>

            <p className="mt-4 text-green-700 font-semibold">
              Amount Paid: ₹{finalPrice}
            </p>

            <button
              onClick={() => {
                setShowSuccess(false);
                navigate("/courses");
              }}
              className="mt-6 px-8 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
            >
              Go to Courses
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
