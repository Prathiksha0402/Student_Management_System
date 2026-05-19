import PDFDocument from "pdfkit";
import QRCode from "qrcode";
import fs from "fs";
import path from "path";
import Certificate from "../models/Certificate.js";
import Student from "../models/Student.js";
import Course from "../models/Course.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { generateCertificateId } from "../utils/generateId.js";

export const issueCertificate = asyncHandler(async (req, res) => {
  const { studentId, courseId } = req.body;
  const student = await Student.findById(studentId);
  const course = await Course.findById(courseId);
  if (!student || !course) {
    res.status(404);
    throw new Error("Student or course not found");
  }

  const certificateId = await generateCertificateId(Certificate);
  const verifyUrl = `${process.env.CLIENT_URL}/verify/${certificateId}`;
  const qrCodeData = await QRCode.toDataURL(verifyUrl);

  const certDir = "uploads/certificates";
  if (!fs.existsSync(certDir)) fs.mkdirSync(certDir, { recursive: true });
  const pdfPath = path.join(certDir, `${certificateId}.pdf`);

  const doc = new PDFDocument({ size: "A4", layout: "landscape" });
  const stream = fs.createWriteStream(pdfPath);
  doc.pipe(stream);

  doc.fontSize(28).text("GRADMAZE", { align: "center" });
  doc.fontSize(14).text("Training Institute", { align: "center" });
  doc.moveDown();
  doc.fontSize(20).text("Certificate of Completion", { align: "center" });
  doc.moveDown(2);
  doc.fontSize(16).text(`This certifies that`, { align: "center" });
  doc.fontSize(24).text(student.fullName, { align: "center" });
  doc.fontSize(14).text(`has successfully completed`, { align: "center" });
  doc.fontSize(18).text(course.name, { align: "center" });
  doc.moveDown();
  doc.fontSize(10).text(`Certificate ID: ${certificateId}`, { align: "center" });
  doc.text(`Issued: ${new Date().toLocaleDateString()}`, { align: "center" });
  doc.end();

  await new Promise((resolve, reject) => {
    stream.on("finish", resolve);
    stream.on("error", reject);
  });

  const certificate = await Certificate.create({
    certificateId,
    student: studentId,
    course: courseId,
    qrCodeData,
    pdfUrl: `/uploads/certificates/${certificateId}.pdf`,
    status: "issued",
    issuedBy: req.user._id,
  });

  res.status(201).json({ success: true, data: certificate });
});

export const verifyCertificate = asyncHandler(async (req, res) => {
  const certificate = await Certificate.findOne({
    certificateId: req.params.id,
    status: "issued",
  })
    .populate("student", "fullName studentId")
    .populate("course", "name duration");

  if (!certificate) {
    return res.status(404).json({
      success: false,
      message: "Certificate not found or revoked",
    });
  }

  res.json({ success: true, valid: true, data: certificate });
});

export const getCertificates = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.student) filter.student = req.query.student;
  if (req.user.role === "student") filter.student = req.user.studentProfile;

  const certs = await Certificate.find(filter)
    .populate("student course", "fullName studentId name");
  res.json({ success: true, data: certs });
});
