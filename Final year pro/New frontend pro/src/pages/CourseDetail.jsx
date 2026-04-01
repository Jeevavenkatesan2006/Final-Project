// src/pages/CourseDetail.jsx

import React from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { courses } from "../data/courses";
import { Star, Users } from "lucide-react";

export default function CourseDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Find course safely (convert to string for comparison)
  const course = courses.find((c) => String(c.id) === String(id));

  if (!course) {
    return (
      <div className="py-20 text-center text-red-600 text-xl">
        Course not found!
        <div className="mt-6">
          <Link
            to="/courses"
            className="px-6 py-3 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
          >
            ← Back to Courses
          </Link>
        </div>
      </div>
    );
  }

  // Convert ₹xx,xxx → number safely
  const originalPrice = Number(String(course.price).replace(/[^0-9]/g, "")) || 0;

  return (
    <div className="py-20 container mx-auto px-6">
      {/* BACK BUTTON */}
      <Link
        to="/courses"
        className="inline-block mb-6 px-5 py-2 rounded-lg bg-blue-600 text-white shadow-md hover:bg-blue-700 transition"
      >
        ← Back to Courses
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* COURSE IMAGE */}
        <img
          src={course.image}
          alt={course.title}
          className="rounded-xl shadow-lg w-full h-auto"
        />

        {/* COURSE DETAILS */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {course.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 mb-4">
            <span className="bg-blue-100 px-3 py-1 rounded text-blue-600 text-sm capitalize">
              {course.category}
            </span>

            <span className="flex items-center text-yellow-500 font-medium">
              <Star size={18} className="mr-1" /> {course.rating}
            </span>

            <span className="flex items-center text-gray-500">
              <Users size={18} className="mr-1" /> {course.students}
            </span>
          </div>

          <p className="text-gray-700 mb-4">{course.description}</p>

          <p className="text-xl font-bold text-blue-600">{course.price}</p>
          <p className="text-green-600">{course.discount}</p>

          {/* BUTTONS */}
          <div className="flex gap-4 mt-6 flex-wrap">
            {/* PURCHASE */}
            <button
              onClick={() =>
                navigate("/payment", {
                  state: {
                    course,
                    finalPrice: originalPrice,
                    discount: 0,
                    medal: "No Medal",
                  },
                })
              }
              className="px-6 py-3 rounded-lg bg-gradient-to-r from-red-500 via-purple-600 to-blue-600 text-white font-semibold hover:opacity-90 transition"
            >
              Purchase Course
            </button>

            {/* QUIZ */}
            <Link
              to={`/quiz/${course.id}`}
              className="px-6 py-3 rounded-lg bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-semibold hover:opacity-90 transition"
            >
              Take Quiz
            </Link>

            {/* ENROLL */}
            <button
              onClick={() => navigate(`/courses/${course.id}/enroll`)} // ✅ fixed path
              className="px-6 py-3 rounded-lg bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold hover:opacity-90 transition"
            >
              Enroll Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
