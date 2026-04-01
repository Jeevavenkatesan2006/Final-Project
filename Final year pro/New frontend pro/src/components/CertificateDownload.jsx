// src/components/CertificateDownload.jsx
import React from "react";

export default function CertificateDownload({ courseTitle }) {
  const downloadCertificate = () => {
    const link = document.createElement("a");
    const blob = new Blob(
      [
        `🎓 Certificate of Completion\n\nThis certifies that the user has successfully completed the course:\n\n"${courseTitle}"\n\nIssued by PulsR Learning Platform.`,
      ],
      { type: "text/plain" }
    );
    link.href = URL.createObjectURL(blob);
    link.download = `${courseTitle}_Certificate.txt`;
    link.click();
  };

  return (
    <div className="p-6 bg-blue-50 border border-blue-300 rounded-xl shadow-md inline-block">
      <h2 className="text-2xl font-bold text-blue-700 mb-4">
        🎉 Congratulations! You will completed this course!
      </h2>
      <button
        onClick={downloadCertificate}
        className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition"
      >
        Download Certificate
      </button>
    </div>
  );
}
