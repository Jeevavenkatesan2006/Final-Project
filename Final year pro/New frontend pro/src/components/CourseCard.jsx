// src/components/CourseCard.jsx

import React from "react";
import { Link } from "react-router-dom";
import { Star, Users } from "lucide-react";

export default function CourseCard({ course }) {
  if (!course) return null; // Safety check

  return (
    <Link
      to={`/courses/${course.id}`} // ✅ Correct plural route
      className="block group"
    >
      <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 cursor-pointer border border-gray-100">

        {/* 🖼️ Course Image */}
        <img
          src={course.image}
          alt={course.title}
          className="w-full h-48 object-cover group-hover:scale-[1.02] transition-transform duration-300"
        />

        {/* 📘 Course Info */}
        <div className="p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs px-3 py-1 bg-blue-100 text-blue-600 rounded-md capitalize">
              {course.category || "General"}
            </span>

            <span className="flex items-center text-sm font-medium text-yellow-500">
              <Star size={16} className="mr-1" /> {course.rating || "4.5"}
            </span>
          </div>

          <h3 className="text-lg font-semibold text-gray-900 mb-1 group-hover:text-indigo-600 transition">
            {course.title}
          </h3>

          <p className="text-gray-600 text-sm mb-1">
            By {course.instructor || "EduQuest Team"}
          </p>

          <div className="flex items-center justify-between text-gray-500 text-sm mb-4">
            <span>📘 {course.duration || "Self-paced"}</span>
            <span className="flex items-center">
              <Users size={16} className="mr-1" /> {course.students || "0+"}
            </span>
          </div>

          {/* 💰 Pricing Section */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-600 text-xl font-bold">
                {course.price || "₹0"}
              </p>
              <p className="text-green-600 text-sm">
                {course.discount || "No discount"}
              </p>
            </div>

            {/* Optional CTA */}
            <button
              type="button"
              className="hidden md:inline-block bg-gradient-to-r from-indigo-500 to-blue-600 text-white px-3 py-1.5 rounded-md text-sm font-medium hover:opacity-90 transition"
            >
              Learn Course →
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}
