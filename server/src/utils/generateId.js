export const generateStudentId = async (Student) => {
  const year = new Date().getFullYear().toString().slice(-2);
  const count = await Student.countDocuments();
  return `GMZ${year}${String(count + 1).padStart(4, "0")}`;
};

export const generateCertificateId = async (Certificate) => {
  const count = await Certificate.countDocuments();
  return `CERT-${Date.now()}-${String(count + 1).padStart(5, "0")}`;
};
