import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { CheckCircle2, XCircle } from "lucide-react";
import { certificatesApi } from "../lib/api";
import BackgroundEffects from "../components/BackgroundEffects";
import Logo from "../components/Logo";

export default function VerifyCertificatePage() {
  const { id } = useParams();
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    certificatesApi
      .verify(id)
      .then((res) => setResult({ valid: true, data: res.data.data }))
      .catch(() => setResult({ valid: false }))
      .finally(() => setLoading(false));
  }, [id]);

  return (
    <div className="relative min-h-screen">
      <BackgroundEffects />
      <div className="flex min-h-screen items-center justify-center px-4 py-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-lg rounded-3xl glass-strong p-8 text-center"
        >
          <Logo className="mx-auto h-12 w-12" showText={false} />
          <h1 className="mt-4 font-display text-2xl font-bold text-white">
            Certificate Verification
          </h1>
          <p className="mt-1 text-sm text-slate-500">ID: {id}</p>

          {loading && <p className="mt-8 text-slate-400">Verifying...</p>}

          {!loading && result?.valid && result.data && (
            <div className="mt-8 space-y-4">
              <CheckCircle2 className="mx-auto h-16 w-16 text-emerald-400" />
              <p className="text-lg font-semibold text-emerald-300">Valid Certificate</p>
              <dl className="space-y-2 text-left text-sm">
                <div className="flex justify-between border-b border-white/5 py-2">
                  <dt className="text-slate-500">Student</dt>
                  <dd className="text-white">{result.data.student.fullName}</dd>
                </div>
                <div className="flex justify-between border-b border-white/5 py-2">
                  <dt className="text-slate-500">Student ID</dt>
                  <dd className="text-white">{result.data.student.studentId}</dd>
                </div>
                <div className="flex justify-between border-b border-white/5 py-2">
                  <dt className="text-slate-500">Course</dt>
                  <dd className="text-white">{result.data.course.name}</dd>
                </div>
                <div className="flex justify-between py-2">
                  <dt className="text-slate-500">Issued</dt>
                  <dd className="text-white">
                    {new Date(result.data.issuedDate).toLocaleDateString()}
                  </dd>
                </div>
              </dl>
            </div>
          )}

          {!loading && !result?.valid && (
            <div className="mt-8">
              <XCircle className="mx-auto h-16 w-16 text-red-400" />
              <p className="mt-4 text-red-300">Certificate not found or revoked</p>
            </div>
          )}

          <Link to="/" className="mt-8 inline-block text-sm text-brand-400 hover:text-brand-300">
            ← Back to GRADMAZE
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
