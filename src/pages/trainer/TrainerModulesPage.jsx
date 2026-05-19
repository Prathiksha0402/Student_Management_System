import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, Plus, Eye, Edit2, X, Video, FileText, Users, CheckCircle2, Circle } from "lucide-react";
import { mockTrainerModules } from "../../data/mockData";

function ModuleModal({ onClose }) {
  const [form, setForm] = useState({ week: "", title: "", description: "", course: "MERN Stack" });
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm" />
      <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} className="relative w-full max-w-lg rounded-3xl bg-white p-8 shadow-2xl">
        <button onClick={onClose} className="absolute right-5 top-5 rounded-full p-2 text-slate-400 hover:bg-slate-100"><X className="h-5 w-5" /></button>
        <h2 className="font-display text-xl font-bold text-slate-900">Add New Module</h2>
        <div className="mt-6 space-y-4">
          {[
            { label: "Week Number", key: "week", placeholder: "e.g. 6" },
            { label: "Module Title", key: "title", placeholder: "e.g. React Router & Context" },
          ].map(({ label, key, placeholder }) => (
            <div key={key}>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">{label}</label>
              <input type="text" value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} placeholder={placeholder} className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20" />
            </div>
          ))}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">Description</label>
            <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={3} placeholder="What will students learn in this module?" className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20" />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">Upload Resources</label>
            <div className="rounded-xl border-2 border-dashed border-slate-200 p-6 text-center text-sm text-slate-400">
              <FileText className="mx-auto h-8 w-8 mb-2 opacity-40" />
              Click to upload notes, slides, or links
            </div>
          </div>
        </div>
        <div className="mt-6 flex gap-3">
          <button onClick={onClose} className="flex-1 rounded-xl border border-slate-200 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50">Save as Draft</button>
          <button onClick={onClose} className="flex-1 rounded-xl bg-gradient-to-r from-brand-500 to-brand-600 py-2.5 text-sm font-semibold text-white">Publish Module</button>
        </div>
      </motion.div>
    </div>
  );
}

export default function TrainerModulesPage() {
  const [modules] = useState(mockTrainerModules);
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <AnimatePresence>{showModal && <ModuleModal onClose={() => setShowModal(false)} />}</AnimatePresence>

      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">Course Modules</h1>
          <p className="text-slate-500">Create and manage weekly learning content for your students</p>
        </div>
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-brand-500 to-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-500/30">
          <Plus className="h-4 w-4" /> Add Module
        </button>
      </motion.div>

      {/* Stats */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="grid grid-cols-3 gap-4">
        {[
          { label: "Total Modules", value: modules.length, color: "text-slate-900" },
          { label: "Published", value: modules.filter((m) => m.status === "Published").length, color: "text-emerald-600" },
          { label: "Avg Completion", value: `${Math.round(modules.filter((m) => m.status === "Published").reduce((s, m) => s + m.studentsCompleted, 0) / modules.filter((m) => m.status === "Published").length)} students`, color: "text-brand-600" },
        ].map((s) => (
          <div key={s.label} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm text-center">
            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
            <p className="mt-0.5 text-xs text-slate-500">{s.label}</p>
          </div>
        ))}
      </motion.div>

      {/* Module List */}
      <div className="space-y-3">
        {modules.map((mod, i) => (
          <motion.div key={mod.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i }} className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:shadow-md hover:border-brand-200 transition-all">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-100 to-indigo-100">
                  <span className="font-display text-sm font-bold text-brand-700">W{mod.week}</span>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-display font-bold text-slate-900">{mod.title}</h3>
                    <span className={`rounded-full border px-2 py-0.5 text-xs font-semibold ${mod.status === "Published" ? "bg-emerald-100 text-emerald-700 border-emerald-200" : "bg-amber-100 text-amber-700 border-amber-200"}`}>
                      {mod.status}
                    </span>
                  </div>
                  <p className="mt-0.5 text-sm text-slate-500">{mod.course}</p>
                  {mod.status === "Published" && (
                    <div className="mt-2 flex items-center gap-1.5 text-xs text-slate-500">
                      <Users className="h-3.5 w-3.5" />
                      {mod.studentsCompleted} students completed
                    </div>
                  )}
                </div>
              </div>
              <div className="flex gap-2 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="flex items-center gap-1 rounded-xl bg-brand-50 px-3 py-1.5 text-xs font-medium text-brand-700 hover:bg-brand-100">
                  <Edit2 className="h-3 w-3" /> Edit
                </button>
                <button className="flex items-center gap-1 rounded-xl bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100">
                  <Eye className="h-3 w-3" /> Preview
                </button>
              </div>
            </div>
            {mod.status === "Published" && (
              <div className="mt-3 border-t border-slate-100 pt-3">
                <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(mod.studentsCompleted / 28) * 100}%` }}
                    transition={{ duration: 0.8, delay: 0.1 * i }}
                    className="h-full rounded-full bg-gradient-to-r from-brand-400 to-indigo-500"
                  />
                </div>
                <p className="mt-1 text-xs text-slate-400">{Math.round((mod.studentsCompleted / 28) * 100)}% of batch completed</p>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
