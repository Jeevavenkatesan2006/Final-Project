import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import jsPDF from "jspdf";
import certificateBg from "../assets/certificate template.png"; // ✅ Background image

export default function CertificatePage() {
  const { courseId } = useParams();
  const navigate = useNavigate();



  // 🧾 Generate PDF Certificate
  const handleDownload = () => {
    const pdf = new jsPDF("landscape", "pt", "a4");
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();

    // 🖼️ Add Background Image
    pdf.addImage(certificateBg, "PNG", 0, 0, pageWidth, pageHeight);

    // ✍️ Name (Centered Correctly)
    pdf.setFont("times", "italic");
    pdf.setFontSize(46);
    pdf.setTextColor(255, 215, 0); // gold tone
    pdf.text(userName, pageWidth / 2, 295, { align: "center" });

    // 📘 Course Text (Below name)
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(18);
    pdf.setTextColor(255, 255, 255);
    pdf.text(
      `has successfully completed the course "${courseId}".`,
      pageWidth / 2,
      335,
      { align: "center" }
    );

    // 📅 Date (Bottom left)
    pdf.setFont("helvetica", "italic");
    pdf.setFontSize(14);
    pdf.text(`Date: ${new Date().toLocaleDateString()}`, 140, 520);

    // 💾 Save the file
    pdf.save(`${courseId}_Certificate.pdf`);
  };

  // 🧭 Navigate back to course list
  const handleBackToCourses = () => {
    navigate("/courses");
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-[#0d0d26] via-[#1a1a40] to-[#0d0d26] py-10">
      {/* Certificate Container */}
      <div className="relative w-[950px] shadow-2xl rounded-lg overflow-hidden border border-yellow-500">
        {/* 🖼️ Background Certificate */}
        <img
          src={certificateBg}
          alt="Certificate Template"
          className="w-full h-auto object-cover"
        />

        {/* 🧾 Overlay Dynamic Text */}
        <div className="absolute inset-0 flex flex-col items-center text-center px-12 pt-[180px]">
          {/* Recipient Name */}
         

         

          {/* Date */}
          <p className="absolute bottom-20 left-24 text-sm text-gray-200">
            Date: {new Date().toLocaleDateString()}
          </p>
        </div>
      </div>

      {/* 🎓 Buttons Section */}
      <div className="flex gap-6 mt-10">
        {/* Download Button */}
        <button
          onClick={handleDownload}
          className="px-8 py-3 bg-gradient-to-r from-yellow-500 via-orange-500 to-yellow-600 text-white rounded-lg text-lg font-medium shadow-md hover:scale-105 transition-transform duration-300"
        >
          Download Certificate
        </button>

        {/* Back to Courses Button */}
        <button
          onClick={handleBackToCourses}
          className="px-8 py-3 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white rounded-lg text-lg font-medium shadow-md hover:scale-105 transition-transform duration-300"
        >
          Back to Courses
        </button>
      </div>
    </div>
  );
}
