import Certificate from "../models/Certificate.js";
import generateCertificate from "../utils/generateCertificate.js";

export const issueCertificate = async (req, res) => {
  const { userId, courseId } = req.body;

  const url = await generateCertificate(userId, courseId);

  const cert = await Certificate.create({
    userId,
    courseId,
    url,
    issuedAt: new Date()
  });

  res.json(cert);
};
