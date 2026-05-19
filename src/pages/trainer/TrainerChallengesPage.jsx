import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Code2, Plus, X, ChevronDown, CheckCircle2, Clock, AlertCircle, Eye, Star } from "lucide-react";
import { mockTrainerChallenges } from "../../data/mockData";

const difficultyStyles = {
  Easy: "bg-emerald-100 text-emerald-700 border-emerald-200",
  Medium: "bg-amber-100 text-amber-700 border-amber-200",
  Hard: "bg-red-100 text-red-700 border-red-200",
};

function ChallengeModal({ onClose }) {
  const [form, setForm] = useState({ title: "", description: "", difficulty: "Easy", dueDate: "" });
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm" />
      <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} className="relative w-full max-w-lg rounded-3xl bg-white p-8 shadow-2xl">
        <button onClick={onClose} className="absolute right-5 top-5 rounded-full p-2 text-slate-400 hover:bg-slate-100"><X className="h-5 w-5" /></button>
        <h2 className="font-display text-xl font-bold text-slate-900">Create New Challenge</h2>
        <div className="mt-6 space-y-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">Challenge Title</label>
            <input type="text" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g. Build a Login Page" className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20" />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">Description</label>
            <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={4} placeholder="Describe the challenge requirements, expected output, and evaluation criteria..." className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">Difficulty</label>
              <div className="relative">
                <select value={form.difficulty} onChange={(e) => setForm({ ...form, difficulty: e.target.value })} className="w-full appearance-none rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 focus:border-brand-500 focus:outline-none">
                  <option>Easy</option>
                  <option>Medium</option>
                  <option>Hard</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              </div>
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">Due Date</label>
              <input type="text" value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} placeholder="e.g. Jun 10, 2026" className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 focus:border-brand-500 focus:outline-none" />
            </div>
          </div>
        </div>
        <div className="mt-6 flex gap-3">
          <button onClick={onClose} className="flex-1 rounded-xl border border-slate-200 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50">Cancel</button>
          <button onClick={onClose} className="flex-1 rounded-xl bg-gradient-to-r from-brand-500 to-brand-600 py-2.5 text-sm font-semibold text-white">Assign Challenge</button>
        </div>
      </motion.div>
    </div>
  );
}

export default function TrainerChallengesPage() {
  const [challenges] = useState(mockTrainerChallenges);
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <AnimatePresence>{showModal && <ChallengeModal onClose={() => setShowModal(false)} />}</AnimatePresence>

      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">Coding Challenges</h1>
          <p className="text-slate-500">Create assignments, track submissions and review student work</p>
        </div>
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-brand-500 to-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-500/30">
          <Plus className="h-4 w-4" /> New Challenge
        </button>
      </motion.div>

      {/* Stats */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="grid grid-cols-4 gap-4">
        {[
          { label: "Challenges", value: challenges.length, color: "text-slate-900", bg: "border-slate-200 bg-white" },
          { label: "Submissions", value: challenges.reduce((s, c) => s + c.submissions, 0), color: "text-brand-600", bg: "border-brand-200 bg-brand-50" },
          { label: "Passed", value: challenges.reduce((s, c) => s + c.passed, 0), color: "text-emerald-600", bg: "border-emerald-200 bg-emerald-50" },
          { label: "Pending Review", value: challenges.reduce((s, c) => s + c.pending, 0), color: "text-amber-600", bg: "border-amber-200 bg-amber-50" },
        ].map((s) => (
          <div key={s.label} className={`rounded-2xl border p-4 text-center shadow-sm ${s.bg}`}>
            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
            <p className="mt-0.5 text-xs text-slate-500">{s.label}</p>
          </div>
        ))}
      </motion.div>

      {/* Challenges */}
      <div className="space-y-4">
        {challenges.map((challenge, i) => (
          <motion.div key={challenge.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.07 * i }} className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md hover:border-brand-200 transition-all">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-slate-900 to-indigo-900">
                  <Code2 className="h-6 w-6 text-brand-300" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-slate-900">{challenge.title}</h3>
                  <div className="mt-1.5 flex items-center gap-2">
                    <span className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${difficultyStyles[challenge.difficulty]}`}>{challenge.difficulty}</span>
                    <span className="flex items-center gap-1 text-xs text-slate-500"><Clock className="h-3 w-3" />Due: {challenge.dueDate}</span>
                  </div>
                </div>
              </div>
              <div className="flex gap-2 shrink-0">
                <button className="flex items-center gap-1 rounded-xl bg-brand-50 px-3 py-1.5 text-xs font-medium text-brand-700 hover:bg-brand-100">
                  <Eye className="h-3.5 w-3.5" /> Submissions
                </button>
              </div>
            </div>

            {/* Submission Stats */}
            <div className="mt-5 grid grid-cols-3 gap-3">
              <div className="rounded-xl bg-slate-50 p-3 text-center">
                <p className="text-lg font-bold text-slate-900">{challenge.submissions}</p>
                <p className="text-xs text-slate-500">Submitted</p>
              </div>
              <div className="rounded-xl bg-emerald-50 p-3 text-center">
                <p className="text-lg font-bold text-emerald-700">{challenge.passed}</p>
                <p className="text-xs text-emerald-600">Passed</p>
              </div>
              <div className="rounded-xl bg-amber-50 p-3 text-center">
                <p className="text-lg font-bold text-amber-700">{challenge.pending}</p>
                <p className="text-xs text-amber-600">Pending Review</p>
              </div>
            </div>

            {/* Progress */}
            {challenge.submissions > 0 && (
              <div className="mt-4">
                <div className="h-2 rounded-full bg-slate-100 overflow-hidden flex">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(challenge.passed / challenge.submissions) * 100}%` }}
                    transition={{ duration: 0.8, delay: 0.1 * i }}
                    className="h-full bg-emerald-500"
                  />
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(challenge.pending / challenge.submissions) * 100}%` }}
                    transition={{ duration: 0.8, delay: 0.1 * i }}
                    className="h-full bg-amber-400"
                  />
                </div>
                <p className="mt-1 text-xs text-slate-400">
                  {Math.round((challenge.passed / challenge.submissions) * 100)}% pass rate
                </p>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
