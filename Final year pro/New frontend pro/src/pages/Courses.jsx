// src/pages/Courses.jsx
import React, { useState, useEffect, useRef } from "react";
import CourseCard from "../components/CourseCard";
import { courses } from "../data/courses";
import gsap from "gsap";

export default function Courses() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [certificateGenerated, setCertificateGenerated] = useState(false);
  const [certificateId, setCertificateId] = useState(null);

  const cardRefs = useRef([]);

  // Categories list (capitalize to match user UI)
  const categories = [
    "All",
    "Artificial Intelligence",
    "Full Stack",
    "Data Science",
    "Cybersecurity",
    "Cloud Computing",
    "Blockchain",
    "Mobile Development",
    "Design",
    "Python",
    "Generative AI"
  ];

  // GSAP animation for cards
  useEffect(() => {
    // ensure array of elements (filter nulls)
    const els = cardRefs.current.filter(Boolean);
    if (!els.length) return;

    gsap.fromTo(
      els,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "opacity,y"
      }
    );
  }, [category, search]);

  // Filter Logic
  const filteredCourses = courses.filter((course) => {
    const matchesCategory =
      category === "All" ||
      (course.category || "").toLowerCase() === category.toLowerCase();
    const matchesSearch = (course.title || "")
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  // Generate the 8 sessions according to the spec
  function generateSessions() {
    // durations cycle through these values
    const durations = [15, 25, 45, 50];
    const sessions = [];

    for (let i = 1; i <= 8; i++) {
      const duration = durations[(i - 1) % durations.length];
      sessions.push({
        id: `s${i}`,
        title: `Session ${i}`,
        durationMinutes: duration,
        description: `Module ${i} — focused learning (${duration} min).`
      });

      // After every 2 sessions, we will show two assessments (theory + coding)
      // These aren't separate sessions, but we'll render them in the UI after pairs.
    }

    return sessions;
  }

  // Build assessments to show after every two sessions
  function generateAssessments() {
    // For the 4 assessment slots, we show [theory, coding]
    const assessments = [];
    const codingDifficulty = ["Easy", "Medium"];
    for (let pair = 1; pair <= 4; pair++) {
      assessments.push({
        pair,
        theory: {
          title: `Theory Assessment ${pair}`,
          type: "theory",
          description: `Short theory test for modules ${pair * 2 - 1} & ${pair * 2}.`
        },
        coding: {
          title: `Coding Assessment ${pair}`,
          type: "coding",
          difficulty: codingDifficulty[(pair - 1) % codingDifficulty.length],
          description: `Coding round ( ${codingDifficulty[(pair - 1) % codingDifficulty.length]} ) — problems related to recent modules.`
        }
      });
    }
    return assessments;
  }

  // Open modal for a course
  function openLearn(course) {
    setSelectedCourse(course);
    setCertificateGenerated(false);
    setCertificateId(null);
    setShowModal(true);
  }

  // Close modal
  function closeModal() {
    setShowModal(false);
    setSelectedCourse(null);
  }

  // Simulate certificate generation (mock)
  function handleGenerateCertificate() {
    // very small simulated generation
    const id = `CERT-${Math.random().toString(36).substring(2, 9).toUpperCase()}`;
    setCertificateId(id);
    setCertificateGenerated(true);
    // In real app: call backend to mint certificate, attach ISO/company stamp assets, etc.
  }

  // UI helpers
  const sessions = generateSessions();
  const assessments = generateAssessments();

  return (
    <section className="py-20 bg-amber-50 min-h-screen">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <div className="w-14 h-14 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl">
              📘
            </div>
          </div>

          <h1 className="text-4xl font-extrabold text-gray-900">Explore Premium Courses</h1>
          <p className="text-gray-600 mt-2">
            Master in-demand skills for 2026 and beyond.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-10">
          <input
            type="text"
            placeholder="Search courses..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full md:w-96 px-4 py-3 rounded-lg border shadow-sm"
          />

          <select
            className="px-4 py-3 rounded-lg border shadow-sm capitalize"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {categories.map((cat) => (
              <option key={cat} value={cat} className="capitalize">
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* Course Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCourses.map((course, index) => (
            <div
              key={course.id}
              ref={(el) => (cardRefs.current[index] = el)}
              className="glass-wrap"
            >
              <CourseCard course={course} onLearn={openLearn} />
            </div>
          ))}
        </div>
      </div>

      {/* Learn Modal */}
      {showModal && selectedCourse && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-6"
          aria-modal="true"
          role="dialog"
        >
          <div
            className="absolute inset-0 bg-black/40"
            onClick={closeModal}
          />

          <div className="relative max-w-3xl w-full bg-white rounded-2xl shadow-xl p-6 overflow-auto max-h-[85vh]">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">{selectedCourse.title}</h2>
                <p className="text-sm text-gray-500 mt-1">{selectedCourse.category}</p>
              </div>

              <div className="ml-auto flex items-center gap-2">
                <button
                  onClick={closeModal}
                  className="text-sm px-3 py-2 rounded-md border hover:bg-gray-50"
                >
                  Close
                </button>
              </div>
            </div>

            <hr className="my-4" />

            {/* Sessions + Assessments */}
            <div className="space-y-4">
              <h3 className="font-semibold text-lg">Course Structure — 8 Sessions (4 Modules pairs)</h3>

              <div className="grid grid-cols-1 gap-3">
                {sessions.map((s, idx) => (
                  <div key={s.id} className="border rounded-lg p-3 bg-gray-50">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-sm font-medium text-gray-800">{s.title}</div>
                        <div className="text-xs text-gray-500">{s.description}</div>
                      </div>
                      <div className="text-sm text-gray-700">{s.durationMinutes} min</div>
                    </div>

                    {/* After each pair (2,4,6,8) render assessments */}
                    {(idx + 1) % 2 === 0 && (
                      <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-2">
                        {(() => {
                          const pairIndex = (idx + 1) / 2 - 1; // 0..3
                          const as = assessments[pairIndex];
                          return (
                            <>
                              <div className="p-2 bg-white rounded border">
                                <div className="text-sm font-semibold">{as.theory.title}</div>
                                <div className="text-xs text-gray-500 mt-1">{as.theory.description}</div>
                                <div className="text-xs text-gray-600 mt-2">Assessment type: Theory</div>
                              </div>

                              <div className="p-2 bg-white rounded border">
                                <div className="text-sm font-semibold">{as.coding.title}</div>
                                <div className="text-xs text-gray-500 mt-1">{as.coding.description}</div>
                                <div className="text-xs text-gray-600 mt-2">Difficulty: {as.coding.difficulty}</div>
                              </div>
                            </>
                          );
                        })()}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Small Project */}
              <div className="pt-4 border-t">
                <h4 className="font-semibold">Final Project</h4>
                <p className="text-sm text-gray-600 mt-1">
                  After completing all 8 sessions and assessments, the learner completes a small project.
                </p>

                <div className="mt-3 flex items-center gap-4 flex-wrap">
                  <div className="text-sm">
                    <strong>Project duration:</strong> 4 days
                  </div>

                  <div className="text-sm">
                    <strong>Expected outcome:</strong> Minimal working project demonstrating course learnings
                  </div>

                  <div className="text-sm">
                    <strong>Certificate:</strong> Generated on successful project submission (ISO stamp, company-approved stamp, signed authority — preview shown below).
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-3">
                  <button
                    onClick={handleGenerateCertificate}
                    className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
                  >
                    Generate Certificate
                  </button>

                  {certificateGenerated && certificateId && (
                    <div className="text-sm text-gray-700">
                      Certificate generated — <span className="font-medium">{certificateId}</span>
                    </div>
                  )}
                </div>

                {/* Certificate preview (mock) */}
                {certificateGenerated && (
                  <div className="mt-4 bg-white border rounded-lg p-4 shadow-sm">
                    <div className="flex items-center justify-between">
                      <div>
                        <h5 className="text-lg font-bold">Certificate of Completion</h5>
                        <p className="text-xs text-gray-500">Course: {selectedCourse.title}</p>
                      </div>

                      <div className="text-right text-xs">
                        <div>Certificate ID: <span className="font-mono">{certificateId}</span></div>
                        <div>Issued: {new Date().toLocaleDateString()}</div>
                      </div>
                    </div>

                    <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
                      <div className="col-span-2">
                        <p className="text-sm text-gray-700">
                          This is to certify that the learner has successfully completed the course and associated
                          assessments and project.
                        </p>

                        <p className="text-xs text-gray-500 mt-2">
                          <strong>Stamp:</strong> [ISO 9001:2015-compliant mark placeholder]
                        </p>
                        <p className="text-xs text-gray-500">
                          <strong>Company stamp:</strong> [Company approved stamp placeholder]
                        </p>
                      </div>

                      <div className="text-center">
                        <div className="text-sm">________________________</div>
                        <div className="text-sm">Authorized Signatory</div>
                        <div className="text-xs text-gray-500">Company Name</div>
                      </div>
                    </div>

                    <div className="mt-3 text-xs text-gray-500">
                      Note: This is a preview. For an official certificate include backend verification and secure stamps/signature images.
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
