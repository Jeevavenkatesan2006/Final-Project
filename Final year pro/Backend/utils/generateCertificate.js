import PDFDocument from "pdfkit";
import fs from "fs";
import path from "path";

/**
 * Generate a course completion certificate PDF
 * @param {string} userId
 * @param {string} courseId
 * @returns {string} file path of generated certificate
 */
export default function generateCertificate(userId, courseId) {
  if (!userId || !courseId) {
    throw new Error("userId and courseId are required");
  }

  // Ensure certificates directory exists
  const certDir = path.join(process.cwd(), "certificates");
  if (!fs.existsSync(certDir)) {
    fs.mkdirSync(certDir, { recursive: true });
  }

  const filePath = path.join(certDir, `${userId}-${courseId}.pdf`);

  const doc = new PDFDocument({ size: "A4", margin: 50 });
  const stream = fs.createWriteStream(filePath);

  doc.pipe(stream);

  // ===== PDF CONTENT =====
  doc
    .fontSize(28)
    .text("Certificate of Completion", {
      align: "center",
      underline: true,
    });

  doc.moveDown(2);

  doc
    .fontSize(16)
    .text("This certifies that", { align: "center" });

  doc.moveDown();

  doc
    .fontSize(22)
    .text(userId, { align: "center", bold: true });

  doc.moveDown();

  doc
    .fontSize(16)
    .text("has successfully completed the course", {
      align: "center",
    });

  doc.moveDown();

  doc
    .fontSize(20)
    .text(courseId, { align: "center" });

  doc.moveDown(2);

  doc
    .fontSize(14)
    .text(`Issued on: ${new Date().toDateString()}`, {
      align: "center",
    });

  // Finish
  doc.end();

  return filePath;
}
