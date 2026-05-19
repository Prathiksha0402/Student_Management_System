import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, Award, QrCode, Download, CheckCircle2, Eye, X } from "lucide-react";
import { mockCertificates } from "../../data/mockData";

// Only show active certs for the student
const studentCerts = mockCertificates.filter((c) => c.status === "Active").slice(0, 2);

function CertificateViewer({ cert, onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm" />
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="relative w-full max-w-2xl">
        {/* Premium certificate */}
        <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-brand-950 p-1 shadow-2xl shadow-brand-500/20">
          <div className="relative rounded-[22px] border border-white/10 bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950 overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 h-64 w-64 rounded-full bg-brand-500/10 blur-3xl" />
            <div className="absolute bottom-0 left-0 h-48 w-48 rounded-full bg-indigo-500/10 blur-2xl" />

            <div className="relative p-10 text-center">
              {/* Border decoration */}
              <div className="absolute inset-4 rounded-2xl border border-white/5 pointer-events-none" />
              <div className="absolute inset-6 rounded-xl border border-white/[0.03] pointer-events-none" />

              <p className="font-display text-xs uppercase tracking-[0.35em] text-brand-400">GRADMAZE Training Institute</p>

              <div className="mt-1 flex items-center justify-center gap-2">
                <div className="h-px w-16 bg-gradient-to-r from-transparent to-brand-500/50" />
                <Shield className="h-6 w-6 text-brand-400" />
                <div className="h-px w-16 bg-gradient-to-l from-transparent to-brand-500/50" />
              </div>

              <h2 className="mt-4 font-display text-4xl font-bold text-white leading-tight">
                Certificate of<br />Completion
              </h2>

              <p className="mt-5 text-slate-400">This is to certify that</p>
              <p className="mt-2 font-display text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-brand-300 to-indigo-300">
                {cert.studentName}
              </p>
              <p className="mt-2 text-slate-400">has successfully completed the course</p>
              <p className="mt-2 font-display text-xl font-bold text-white">{cert.course}</p>

              <div className="mx-auto mt-8 max-w-sm">
                <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                <div className="mt-6 grid grid-cols-3 gap-4 text-sm">
                  <div className="text-center">
                    <p className="text-slate-500 text-xs">Certificate ID</p>
                    <p className="mt-1 font-mono text-xs font-bold text-brand-300">{cert.id}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-slate-500 text-xs">Completed On</p>
                    <p className="mt-1 font-semibold text-white text-xs">{cert.completionDate}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-slate-500 text-xs">Issued On</p>
                    <p className="mt-1 font-semibold text-white text-xs">{cert.issuedDate}</p>
                  </div>
                </div>
              </div>

              {/* QR Code */}
              <div className="mt-8 flex flex-col items-center">
                <div className="flex h-24 w-24 flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/5">
                  <QrCode className="h-14 w-14 text-white/40" />
                  <p className="mt-1 text-[8px] text-white/30 uppercase tracking-widest">Scan to verify</p>
                </div>
                <p className="mt-2 text-xs text-slate-500">gradmaze.com/verify/{cert.id}</p>
              </div>

              <div className="mt-6 flex items-center justify-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                <p className="text-xs text-emerald-400 font-semibold">Verified & Digitally Signed</p>
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-4 flex justify-center gap-3">
          <button onClick={onClose} className="rounded-xl border border-white/20 px-5 py-2.5 text-sm font-medium text-white hover:bg-white/10">Close</button>
          <button className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-500 to-brand-600 px-5 py-2.5 text-sm font-semibold text-white">
            <Download className="h-4 w-4" /> Download PDF
          </button>
        </div>
      </motion.div>
    </div>
  );
}

export default function StudentCertificatesPage() {
  const [viewCert, setViewCert] = useState(null);

  return (
    <div className="space-y-6">
      <AnimatePresence>
        {viewCert && <CertificateViewer cert={viewCert} onClose={() => setViewCert(null)} />}
      </AnimatePresence>

      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display text-2xl font-bold text-slate-800 sm:text-3xl">My Certificates</h1>
        <p className="text-slate-500">Download and share your GRADMAZE certificates</p>
      </motion.div>

      {studentCerts.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2">
          {studentCerts.map((cert, i) => (
            <motion.div key={cert.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 * i }} className="group relative rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all">
              {/* Certificate Preview Card */}
              <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-brand-900 p-8 text-center">
                <div className="flex justify-center">
                  <div className="rounded-2xl bg-white/10 p-3">
                    <Shield className="h-8 w-8 text-brand-300" />
                  </div>
                </div>
                <p className="mt-3 text-xs uppercase tracking-widest text-brand-400">Certificate of Completion</p>
                <h3 className="mt-2 font-display text-xl font-bold text-white">{cert.studentName}</h3>
                <p className="mt-1 text-sm text-slate-300">{cert.course}</p>
                <div className="mt-4 flex items-center justify-center gap-1.5 text-xs text-emerald-400">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Valid Certificate
                </div>
              </div>

              {/* Info Strip */}
              <div className="border-t border-white/10 bg-slate-900/80 px-6 py-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-mono text-xs text-slate-400">{cert.id}</p>
                    <p className="text-xs text-slate-500 mt-0.5">Completed: {cert.completionDate}</p>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => setViewCert(cert)} className="rounded-xl bg-brand-500/20 px-3 py-1.5 text-xs font-semibold text-brand-300 hover:bg-brand-500/30 flex items-center gap-1">
                      <Eye className="h-3.5 w-3.5" /> View
                    </button>
                    <button className="rounded-xl bg-white/10 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/20 flex items-center gap-1">
                      <Download className="h-3.5 w-3.5" /> PDF
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center justify-center py-20 rounded-3xl border border-slate-200 bg-slate-50 text-slate-400">
          <Award className="h-16 w-16 mb-4 opacity-30" />
          <p className="font-display text-lg font-semibold text-slate-500">No certificates yet</p>
          <p className="mt-1 text-sm">Complete your course to earn your certificate</p>
        </motion.div>
      )}

      {/* QR Verification Info */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="rounded-2xl border border-brand-200 bg-brand-50 p-5">
        <div className="flex items-start gap-3">
          <QrCode className="h-6 w-6 text-brand-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-brand-900">QR-Verified Certificates</p>
            <p className="mt-1 text-sm text-brand-700">Every GRADMAZE certificate contains a unique QR code. Anyone can scan it to instantly verify authenticity at <span className="font-mono font-semibold">gradmaze.com/verify/[ID]</span></p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
