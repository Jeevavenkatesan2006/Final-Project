// src/pages/QuizSelect.jsx

import React, { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";
import { courses } from "../data/courses";

export default function QuizSelect() {
  const navigate = useNavigate();
  const cardsRef = useRef([]);

  useEffect(() => {
    // FIX: Reset refs to avoid animation bugs
    cardsRef.current = cardsRef.current.slice(0, courses.length);

    gsap.fromTo(
      cardsRef.current,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.15,
        ease: "power3.out",
      }
    );
  }, []);

  return (
    <section className="min-h-screen bg-sky-50 py-20 px-6">
      <div className="max-w-5xl mx-auto">

        {/* Title */}
        <h1 className="text-4xl font-extrabold text-gray-900 text-center mb-4">
          Select a Course to Begin the Quiz
        </h1>

        <p className="text-gray-600 text-center mb-12">
          You will receive <b>75 shuffled questions</b> related to the selected course.
        </p>

        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {courses.map((course, i) => (
            <div
              key={course.id}
              ref={(el) => (cardsRef.current[i] = el)}
              onClick={() => navigate(`/quiz/${course.id}`)}
              className="
                cursor-pointer bg-white shadow-lg p-6 rounded-xl
                hover:shadow-xl transition-all
                hover:-translate-y-1
              "
              style={{ opacity: 1 }}   // FIX: prevent invisible white cards
            >
              {/* Image */}
              <div className="w-full h-40 rounded-lg mb-4 overflow-hidden">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover rounded-lg"
                />
              </div>

              {/* Title */}
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                {course.title}
              </h2>

              {/* Category */}
              <span className="inline-block bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm capitalize">
                {course.category}
              </span>

              {/* Rating */}
              <p className="text-sm text-gray-500 mt-2">
                ⭐ {course.rating} &nbsp; | &nbsp; {course.students} students
              </p>

              {/* Start Quiz Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation(); // Prevent blocking card click
                  navigate(`/quiz/${course.id}`);
                }}
                className="
                  mt-4 w-full py-2 bg-blue-600 text-white rounded-lg
                  hover:bg-blue-700 transition
                "
              >
                Start Quiz
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
