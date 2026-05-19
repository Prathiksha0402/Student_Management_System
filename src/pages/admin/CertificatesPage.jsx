import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, Search, Download, CheckCircle2, XCircle, QrCode, Eye, Plus } from "lucide-react";
import { mockCertificates } from "../../data/mockData";

const statusStyles = {
  Active: { bg: "bg-emerald-100 text-emerald-700 border-emerald-200", icon: CheckCircle2 },
  Revoked: { bg: "bg-red-100 text-red-700 border-red-200", icon: XCircle },
};

function CertificatePreview({ cert, onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="absolute inset-0 bg-slate-900/70 backdrop-blur-sm" />
      <motion.div initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9 }} className="relative w-full max-w-2xl">
        {/* Certificate Design */}
        <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-brand-950 p-1 shadow-2xl">
          <div className="relative rounded-[22px] border border-white/10 bg-gradient-to-br from-slate-900 to-indigo-950 p-10 text-center overflow-hidden">
            {/* Decorative rings */}
            <div className="absolute -top-20 -right-20 h-60 w-60 rounded-full border border-brand-500/20" />
            <div className="absolute -bottom-16 -left-16 h-48 w-48 rounded-full border border-indigo-500/20" />

            <div className="relative">
              <p className="font-display text-xs uppercase tracking-[0.3em] text-brand-400">GRADMAZE Training Institute</p>
              <h2 className="mt-4 font-display text-4xl font-bold text-white">Certificate of Completion</h2>
              <p className="mt-2 text-slate-400">This is to certify that</p>
              <p className="mt-3 font-display text-3xl font-bold text-brand-300">{cert.studentName}</p>
              <p className="mt-2 text-slate-300">has successfully completed the course</p>
              <p className="mt-2 font-display text-xl font-semibold text-white">{cert.course}</p>

              <div className="mt-8 flex justify-center gap-8 text-sm">
                <div className="text-center">
                  <p className="text-slate-500">Certificate ID</p>
                  <p className="font-mono text-xs font-semibold text-brand-300">{cert.id}</p>
                </div>
                <div className="text-center">
                  <p className="text-slate-500">Completed</p>
                  <p className="font-semibold text-white">{cert.completionDate}</p>
                </div>
                <div className="text-center">
                  <p className="text-slate-500">Issued</p>
                  <p className="font-semibold text-white">{cert.issuedDate}</p>
                </div>
              </div>

              {/* QR Code placeholder */}
              <div className="mt-8 flex justify-center">
                <div className="flex h-20 w-20 flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-white/30">
                  <QrCode className="h-10 w-10" />
                  <p className="mt-1 text-[8px]">SCAN TO VERIFY</p>
                </div>
              </div>

              <div className="mt-6 border-t border-white/10 pt-4 text-xs text-slate-500">
                Verify at: gradmaze.com/verify/{cert.id}
              </div>
            </div>
          </div>
        </div>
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

export default function CertificatesPage() {
  const [certificates] = useState(mockCertificates);
  const [search, setSearch] = useState("");
  const [previewCert, setPreviewCert] = useState(null);

  const filtered = certificates.filter((c) =>
    c.studentName.toLowerCase().includes(search.toLowerCase()) ||
    c.id.toLowerCase().includes(search.toLowerCase()) ||
    c.course.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <AnimatePresence>
        {previewCert && <CertificatePreview cert={previewCert} onClose={() => setPreviewCert(null)} />}
      </AnimatePresence>

      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">Certificates</h1>
          <p className="text-slate-500">Issue, verify and manage student certificates with QR codes</p>
        </div>
        <button className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-brand-500 to-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-500/30">
          <Plus className="h-4 w-4" /> Issue Certificate
        </button>
      </motion.div>

      {/* Stats */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="grid grid-cols-3 gap-4">
        {[
          { label: "Total Issued", value: certificates.length, color: "text-slate-900", bg: "border-slate-200 bg-white" },
          { label: "Active", value: certificates.filter((c) => c.status === "Active").length, color: "text-emerald-600", bg: "border-emerald-200 bg-emerald-50" },
          { label: "Revoked", value: certificates.filter((c) => c.status === "Revoked").length, color: "text-red-600", bg: "border-red-200 bg-red-50" },
        ].map((s) => (
          <div key={s.label} className={`rounded-2xl border p-4 shadow-sm text-center ${s.bg}`}>
            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
            <p className="mt-0.5 text-xs text-slate-500">{s.label}</p>
          </div>
        ))}
      </motion.div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input type="text" placeholder="Search by student, ID or course..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-4 text-sm text-slate-900 shadow-sm focus:border-brand-500 focus:outline-none" />
      </div>

      {/* Certificate List */}
      <div className="grid gap-4 sm:grid-cols-2">
        {filtered.map((cert, i) => {
          const style = statusStyles[cert.status];
          const StatusIcon = style.icon;
          return (
            <motion.div key={cert.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 * i }} className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md hover:border-brand-200 transition-all">
              <div className="flex items-start justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-100 to-indigo-100">
                  <Shield className="h-6 w-6 text-brand-600" />
                </div>
                <span className={`flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${style.bg}`}>
                  <StatusIcon className="h-3 w-3" />
                  {cert.status}
                </span>
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-slate-900">{cert.studentName}</h3>
              <p className="mt-0.5 text-sm font-medium text-brand-600">{cert.course}</p>
              <p className="mt-0.5 text-xs font-mono text-slate-400">{cert.id} · {cert.studentId}</p>
              <div className="mt-3 flex gap-4 text-xs text-slate-500">
                <span>Completed: {cert.completionDate}</span>
                <span>Issued: {cert.issuedDate}</span>
              </div>
              <div className="mt-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => setPreviewCert(cert)} className="flex flex-1 items-center justify-center gap-1 rounded-xl bg-brand-50 py-2 text-xs font-medium text-brand-700 hover:bg-brand-100">
                  <Eye className="h-3.5 w-3.5" /> Preview
                </button>
                <button className="flex flex-1 items-center justify-center gap-1 rounded-xl bg-slate-50 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100">
                  <QrCode className="h-3.5 w-3.5" /> Verify
                </button>
                <button className="flex flex-1 items-center justify-center gap-1 rounded-xl bg-slate-50 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100">
                  <Download className="h-3.5 w-3.5" /> Download
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
