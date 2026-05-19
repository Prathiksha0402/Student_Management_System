import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Code2, CheckCircle2, Clock, XCircle, Upload, X, MessageCircle, ChevronDown } from "lucide-react";
import { mockChallenges } from "../../data/mockData";

const statusConfig = {
  Passed: { bg: "bg-emerald-100 text-emerald-700 border-emerald-200", icon: CheckCircle2 },
  "In Review": { bg: "bg-brand-100 text-brand-700 border-brand-200", icon: Clock },
  Submitted: { bg: "bg-violet-100 text-violet-700 border-violet-200", icon: Clock },
  Assigned: { bg: "bg-slate-100 text-slate-600 border-slate-200", icon: Code2 },
  Failed: { bg: "bg-red-100 text-red-700 border-red-200", icon: XCircle },
};

const difficultyStyles = {
  Easy: "bg-emerald-100 text-emerald-700 border-emerald-200",
  Medium: "bg-amber-100 text-amber-700 border-amber-200",
  Hard: "bg-red-100 text-red-700 border-red-200",
};

function SubmitModal({ challenge, onClose }) {
  const [code, setCode] = useState("");
  const [tab, setTab] = useState("paste");

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" />
      <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} className="relative w-full max-w-2xl rounded-3xl bg-white p-8 shadow-2xl">
        <button onClick={onClose} className="absolute right-5 top-5 rounded-full p-2 text-slate-400 hover:bg-slate-100"><X className="h-5 w-5" /></button>
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-slate-900 to-indigo-900">
            <Code2 className="h-6 w-6 text-brand-300" />
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900">{challenge.title}</h2>
            <span className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${difficultyStyles[challenge.difficulty]}`}>{challenge.difficulty}</span>
          </div>
        </div>
        <p className="mt-4 rounded-xl bg-slate-50 p-3 text-sm text-slate-600">{challenge.description}</p>

        {/* Tabs */}
        <div className="mt-5 flex gap-2">
          {["paste", "upload"].map((t) => (
            <button key={t} onClick={() => setTab(t)} className={`rounded-xl px-4 py-2 text-sm font-medium transition ${tab === t ? "bg-brand-100 text-brand-700" : "text-slate-500 hover:bg-slate-50"}`}>
              {t === "paste" ? "Paste Code" : "Upload File"}
            </button>
          ))}
        </div>

        {tab === "paste" ? (
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            rows={10}
            placeholder="// Paste your code here..."
            className="mt-3 w-full rounded-xl border border-slate-200 bg-slate-950 p-4 font-mono text-sm text-green-400 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
          />
        ) : (
          <div className="mt-3 rounded-xl border-2 border-dashed border-slate-200 p-10 text-center">
            <Upload className="mx-auto h-10 w-10 text-slate-300" />
            <p className="mt-2 text-sm text-slate-400">Drag & drop your files here, or click to browse</p>
            <p className="mt-1 text-xs text-slate-300">.js, .jsx, .html, .css, .zip accepted</p>
          </div>
        )}

        <div className="mt-5 flex gap-3">
          <button onClick={onClose} className="flex-1 rounded-xl border border-slate-200 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50">Cancel</button>
          <button onClick={onClose} className="flex-1 rounded-xl bg-gradient-to-r from-brand-500 to-brand-600 py-2.5 text-sm font-semibold text-white">Submit for Review</button>
        </div>
      </motion.div>
    </div>
  );
}

export default function StudentChallengesPage() {
  const [challenges] = useState(mockChallenges);
  const [submitChallenge, setSubmitChallenge] = useState(null);

  const submitted = challenges.filter((c) => ["Submitted", "In Review", "Passed", "Failed"].includes(c.status)).length;
  const passed = challenges.filter((c) => c.status === "Passed").length;

  return (
    <div className="space-y-6">
      <AnimatePresence>
        {submitChallenge && <SubmitModal challenge={submitChallenge} onClose={() => setSubmitChallenge(null)} />}
      </AnimatePresence>

      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-brand-900 p-6 text-white shadow-xl">
        <p className="text-sm text-brand-300">MERN Stack Course</p>
        <h1 className="font-display text-2xl font-bold">Coding Challenges</h1>
        <p className="mt-1 text-sm text-slate-300">{passed} passed · {submitted - passed} in review · {challenges.length - submitted} assigned</p>
        <div className="mt-4 h-2 rounded-full bg-white/10 overflow-hidden">
          <motion.div initial={{ width: 0 }} animate={{ width: `${(passed / challenges.length) * 100}%` }} transition={{ duration: 1 }} className="h-full bg-gradient-to-r from-brand-400 to-emerald-400" />
        </div>
      </motion.div>

      {/* Challenges */}
      <div className="space-y-4">
        {challenges.map((challenge, i) => {
          const config = statusConfig[challenge.status];
          const StatusIcon = config.icon;
          const canSubmit = challenge.status === "Assigned";

          return (
            <motion.div key={challenge.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.07 * i }} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-all">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${challenge.status === "Passed" ? "bg-emerald-100" : "bg-gradient-to-br from-slate-900 to-indigo-900"}`}>
                    {challenge.status === "Passed" ? (
                      <CheckCircle2 className="h-6 w-6 text-emerald-600" />
                    ) : (
                      <Code2 className="h-6 w-6 text-brand-300" />
                    )}
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-slate-900">{challenge.title}</h3>
                    <div className="mt-1.5 flex flex-wrap items-center gap-2">
                      <span className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${difficultyStyles[challenge.difficulty]}`}>{challenge.difficulty}</span>
                      <span className="flex items-center gap-1 text-xs text-slate-500"><Clock className="h-3 w-3" />Due: {challenge.dueDate}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${config.bg}`}>
                    <StatusIcon className="h-3.5 w-3.5" />
                    {challenge.status}
                  </span>
                  {canSubmit && (
                    <button
                      onClick={() => setSubmitChallenge(challenge)}
                      className="rounded-xl bg-gradient-to-r from-brand-500 to-brand-600 px-4 py-1.5 text-xs font-semibold text-white hover:from-brand-600 hover:to-brand-700 shadow shadow-brand-500/30"
                    >
                      Submit
                    </button>
                  )}
                </div>
              </div>

              <p className="mt-4 text-sm text-slate-600 line-clamp-2">{challenge.description}</p>

              {/* Feedback */}
              {challenge.feedback && (
                <div className="mt-4 flex items-start gap-2 rounded-xl bg-emerald-50 border border-emerald-200 p-3">
                  <MessageCircle className="h-4 w-4 text-emerald-600 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-emerald-700">Trainer Feedback</p>
                    <p className="mt-0.5 text-sm text-emerald-800">"{challenge.feedback}"</p>
                  </div>
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
