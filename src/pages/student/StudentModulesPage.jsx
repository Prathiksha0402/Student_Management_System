import { useState } from "react";
import { motion } from "framer-motion";
import { BookOpen, Video, FileText, CheckCircle2, Lock, ChevronRight, Trophy } from "lucide-react";
import { mockModules } from "../../data/mockData";

export default function StudentModulesPage() {
  const [modules] = useState(mockModules);
  const [expanded, setExpanded] = useState(null);

  const completed = modules.filter((m) => m.completed).length;
  const progressPct = Math.round((completed / modules.length) * 100);

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="rounded-3xl bg-gradient-to-br from-brand-600 via-brand-700 to-indigo-800 p-6 text-white shadow-xl shadow-brand-500/20">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm text-brand-200">MERN Stack Course</p>
            <h1 className="font-display text-2xl font-bold">Learning Modules</h1>
            <p className="mt-1 text-sm text-brand-200">{completed} of {modules.length} modules completed</p>
          </div>
          <div className="text-right">
            <p className="text-5xl font-bold">{progressPct}%</p>
            <p className="text-sm text-brand-200">Progress</p>
          </div>
        </div>
        <div className="mt-5">
          <div className="h-3 rounded-full bg-white/20 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="h-full rounded-full bg-gradient-to-r from-white/80 to-white"
            />
          </div>
          <div className="mt-2 flex justify-between text-xs text-brand-200">
            <span>Week 1 — HTML</span>
            <span>Week {modules.length} — Full Stack</span>
          </div>
        </div>
      </motion.div>

      {/* Achievement Banner */}
      {completed >= 4 && (
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }} className="flex items-center gap-3 rounded-2xl border border-amber-200 bg-gradient-to-r from-amber-50 to-yellow-50 p-4">
          <Trophy className="h-8 w-8 text-amber-500 shrink-0" />
          <div>
            <p className="font-semibold text-amber-900">Great Progress! 🎉</p>
            <p className="text-sm text-amber-700">You've completed {completed} modules. Keep going — you're halfway there!</p>
          </div>
        </motion.div>
      )}

      {/* Module List */}
      <div className="space-y-3">
        {modules.map((module, i) => {
          const isLocked = !module.completed && modules.findIndex((m) => !m.completed) < i;
          const isExpanded = expanded === module.id;

          return (
            <motion.div
              key={module.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.04 * i }}
              className={`rounded-2xl border bg-white shadow-sm transition-all ${module.completed ? "border-emerald-200" : isLocked ? "border-slate-100 opacity-60" : "border-brand-200"}`}
            >
              <button
                onClick={() => !isLocked && setExpanded(isExpanded ? null : module.id)}
                className="flex w-full items-center gap-4 p-5 text-left"
              >
                {/* Status Icon */}
                <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl ${module.completed ? "bg-emerald-100" : isLocked ? "bg-slate-100" : "bg-brand-100"}`}>
                  {module.completed ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                  ) : isLocked ? (
                    <Lock className="h-5 w-5 text-slate-400" />
                  ) : (
                    <span className="font-display text-sm font-bold text-brand-700">W{module.week}</span>
                  )}
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-slate-400">WEEK {module.week}</span>
                    {module.completed && <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-700">Completed ✓</span>}
                    {!module.completed && !isLocked && <span className="rounded-full bg-brand-100 px-2 py-0.5 text-xs font-semibold text-brand-700">In Progress</span>}
                  </div>
                  <h3 className="mt-0.5 font-display font-bold text-slate-900">{module.title}</h3>
                </div>

                {!isLocked && <ChevronRight className={`h-5 w-5 text-slate-400 transition-transform ${isExpanded ? "rotate-90" : ""}`} />}
              </button>

              {/* Expanded Content */}
              {isExpanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  className="border-t border-slate-100 px-5 pb-5"
                >
                  <p className="mt-4 text-sm text-slate-600">{module.description}</p>
                  <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {module.hasVideo && (
                      <button className="flex items-center gap-2 rounded-xl bg-brand-50 px-3 py-2.5 text-sm font-medium text-brand-700 hover:bg-brand-100 transition">
                        <Video className="h-4 w-4" /> Watch Video
                      </button>
                    )}
                    {Array.from({ length: module.resources }).map((_, j) => (
                      <button key={j} className="flex items-center gap-2 rounded-xl bg-slate-50 px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 transition">
                        <FileText className="h-4 w-4 text-slate-400" /> Resource {j + 1}
                      </button>
                    ))}
                  </div>
                  {!module.completed && (
                    <button className="mt-4 w-full rounded-xl bg-gradient-to-r from-brand-500 to-brand-600 py-2.5 text-sm font-semibold text-white shadow hover:from-brand-600 hover:to-brand-700 transition">
                      Mark as Complete ✓
                    </button>
                  )}
                </motion.div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
