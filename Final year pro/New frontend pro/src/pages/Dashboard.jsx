import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { BookOpen, Trophy, Award, TrendingUp, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import axios from "axios";

// 🧠 Typewriter Heading Animation
const Typewriter = ({ text, colors }) => {
  const [display, setDisplay] = useState("");
  const [colorIndex, setColorIndex] = useState(0);

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setDisplay(text.slice(0, i));
      i++;
      if (i > text.length) clearInterval(interval);
    }, 80);

    const colorChange = setInterval(() => {
      setColorIndex((c) => (c + 1) % colors.length);
    }, 600);

    return () => {
      clearInterval(interval);
      clearInterval(colorChange);
    };
  }, [text]);

  return (
    <span style={{ color: colors[colorIndex], transition: "0.3s ease" }}>
      {display}
    </span>
  );
};

export default function Dashboard() {
  // ======= Dashboard Data =======
  const [enrolledCourses, setEnrolledCourses] = useState(0);
  const [quizAttempts, setQuizAttempts] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [medals, setMedals] = useState(0);
  const [totalSavings, setTotalSavings] = useState(0);
  const [loading, setLoading] = useState(true);

  const headingColors = ["#2563eb", "#10b981", "#f43f5e", "#f97316"];

  // ✅ Fetch Dashboard Data from MongoDB
  useEffect(() => {
    const userId = localStorage.getItem("userId");

    const fetchData = async () => {
      try {
        if (!userId) throw new Error("No user logged in");

        const res = await axios.get(
          `http://localhost:5000/api/dashboard/${userId}`
        );

        const data = res.data;
        setEnrolledCourses(data.enrolledCourses || 0);
        setQuizAttempts(data.quizAttempts || 0);
        setMedals(data.medalsEarned || 0);
        setTotalSavings(data.totalSavings || 0);

        const scores =
          data.quizPerformance?.map((q) => q.score || 0) || [0];
        setBestScore(Math.max(...scores));
      } catch (err) {
        console.warn("⚠️ MongoDB not connected, using localStorage fallback.");
        // Fallback to local data
        const enrolled = JSON.parse(localStorage.getItem("myCourses")) || [];
        const quiz = JSON.parse(localStorage.getItem("quizHistory")) || [];

        setEnrolledCourses(enrolled.length);
        setQuizAttempts(quiz.length);
        setBestScore(Math.max(0, ...quiz.map((q) => q.score || 0)));
        setMedals(quiz.filter((q) => q.medal && q.medal !== "None").length);
        setTotalSavings(quiz.reduce((sum, q) => sum + (q.discount || 0), 0));
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center text-xl text-gray-600">
        Loading your dashboard...
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 to-blue-100 p-6">
      {/* ================= HEADER ================= */}
      <h1 className="text-4xl font-extrabold text-gray-900 flex items-center gap-2">
        <Typewriter text="Welcome back, Student!" colors={headingColors} /> 👋
      </h1>
      <p className="text-gray-600 mb-8 text-lg">
        Your learning progress overview
      </p>

      {/* ================= TOP CARDS ================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Enrolled Courses */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl p-6 shadow-md flex items-center gap-4 border border-gray-100"
        >
          <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center">
            <BookOpen size={26} />
          </div>
          <div>
            <p className="text-gray-600 text-sm">Enrolled Courses</p>
            <h2 className="text-xl font-bold">{enrolledCourses}</h2>
          </div>
        </motion.div>

        {/* Quiz Attempts */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl p-6 shadow-md flex items-center gap-4 border border-gray-100"
        >
          <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center">
            <Trophy size={26} />
          </div>
          <div>
            <p className="text-gray-600 text-sm">Quiz Attempts</p>
            <h2 className="text-xl font-bold">{quizAttempts}</h2>
          </div>
        </motion.div>

        {/* Medals */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl p-6 shadow-md flex items-center gap-4 border border-gray-100"
        >
          <div className="w-12 h-12 bg-yellow-100 text-yellow-600 rounded-xl flex items-center justify-center">
            <Award size={26} />
          </div>
          <div>
            <p className="text-gray-600 text-sm">Medals Earned</p>
            <h2 className="text-xl font-bold">{medals}</h2>
          </div>
        </motion.div>

        {/* Savings */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl p-6 shadow-md flex items-center gap-4 border border-gray-100"
        >
          <div className="w-12 h-12 bg-green-100 text-green-600 rounded-xl flex items-center justify-center">
            <TrendingUp size={26} />
          </div>
          <div>
            <p className="text-gray-600 text-sm">Total Savings</p>
            <h2 className="text-xl font-bold">₹{totalSavings}</h2>
          </div>
        </motion.div>
      </div>

      {/* ================= SIDE + MAIN GRID ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-10">
        {/* ================= MY COURSES ================= */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-2 bg-white p-0 rounded-xl shadow-md border border-gray-100"
        >
          <div className="flex items-center justify-between p-5 border-b">
            <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
              <Sparkles className="text-blue-600" /> My Courses
            </h2>
            <Link
              to="/courses"
              className="px-4 py-1.5 bg-gray-100 rounded-lg text-sm hover:bg-gray-200"
            >
              Browse All
            </Link>
          </div>

          {enrolledCourses === 0 ? (
            <div className="text-center p-16">
              <BookOpen size={45} className="mx-auto text-gray-400 mb-4" />
              <h3 className="text-lg font-semibold">No courses enrolled</h3>
              <p className="text-gray-600 text-sm mt-1">Buy your first course</p>

              <Link
                to="/courses"
                className="mt-5 inline-block px-6 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700"
              >
                Browse Courses
              </Link>
            </div>
          ) : (
            <div className="p-6 text-gray-700">
              <p className="text-gray-900 text-lg font-semibold mb-4">
                You have enrolled in {enrolledCourses} course
                {enrolledCourses > 1 ? "s" : ""}
              </p>
              <Link
                to="/courses"
                className="text-blue-600 underline text-sm"
              >
                View all enrolled courses →
              </Link>
            </div>
          )}
        </motion.div>

        {/* ========= QUIZ & ACTIONS ========= */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          {/* Quiz Performance */}
          <div className="bg-white rounded-xl shadow-md border p-6 text-center">
            <h2 className="text-lg font-semibold text-left mb-4">
              Quiz Performance
            </h2>

            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
              <Award size={32} className="text-blue-600" />
            </div>

            <h3 className="text-3xl font-bold mt-4">{bestScore}</h3>
            <p className="text-gray-600 text-sm">Best Score</p>
            <p className="text-green-600 text-sm mt-2">
              Higher score = Higher discount
            </p>

            <Link
              to="/quiz"
              className="mt-4 block w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              Start Quiz
            </Link>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-xl shadow-md border p-6">
            <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>

            <div className="space-y-3">
              <Link
                to="/courses"
                className="flex items-center gap-3 p-3 bg-gray-100 rounded-lg hover:bg-gray-200"
              >
                <BookOpen size={18} /> Browse Courses
              </Link>

              <Link
                to="/quiz"
                className="flex items-center gap-3 p-3 bg-gray-100 rounded-lg hover:bg-gray-200"
              >
                <Trophy size={18} /> Take Quiz
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
