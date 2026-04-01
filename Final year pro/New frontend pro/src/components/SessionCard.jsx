// src/components/SessionCard.jsx
import React from "react";

export default function SessionCard({ session, completed = false, onComplete }) {
  // Ensure `completed` is strictly boolean
  const isCompleted = Boolean(completed);

  return (
    <div className="border rounded-xl shadow-lg p-4 bg-white transition-transform transform hover:scale-[1.01]">
      {/* Title */}
      <h2 className="text-lg font-semibold mb-2 text-gray-800">
        {session?.title || "Untitled Session"}
      </h2>

      {/* Video */}
      {session?.videoUrl ? (
        <iframe
          width="100%"
          height="200"
          src={session.videoUrl}
          title={session.title}
          className="rounded-lg mb-4"
          allowFullScreen
        ></iframe>
      ) : (
        <div className="w-full h-[200px] bg-gray-200 flex items-center justify-center text-gray-500 rounded-lg mb-4">
          Video not available
        </div>
      )}

      {/* Duration */}
      <p className="text-gray-600 mb-3">
        Duration: {session?.duration ? `${session.duration} mins` : "N/A"}
      </p>

      {/* Completion button */}
      <button
        onClick={() => !isCompleted && onComplete?.()}
        disabled={isCompleted}
        className={`w-full px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${
          isCompleted
            ? "bg-gray-400 text-white cursor-not-allowed"
            : "bg-green-600 hover:bg-green-700 text-white"
        }`}
      >
        {isCompleted ? "Completed" : "Mark as Complete"}
      </button>
    </div>
  );
}
