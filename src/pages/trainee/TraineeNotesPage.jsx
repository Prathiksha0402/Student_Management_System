import { motion } from "framer-motion";
import { Download, FileText } from "lucide-react";
import { pendingNotes } from "../../data/mockData";

const categories = [
  "Class Notes",
  "Assignments",
  "Lab Materials",
  "Interview Questions",
  "Internship Tasks",
];

const allNotes = [
  ...pendingNotes,
  { id: 3, title: "React Router v6 Guide", category: "Class Notes" },
  { id: 4, title: "DSA – Arrays & Strings", category: "Interview Questions" },
];

export default function TraineeNotesPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display text-2xl font-bold text-slate-900">Notes</h1>
        <p className="text-slate-600">Study materials from your trainer</p>
      </motion.div>

      <div className="flex flex-wrap gap-2">
        {categories.map((cat, i) => (
          <motion.button
            key={cat}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.04 }}
            type="button"
            className={`rounded-full px-4 py-2 text-xs font-medium ${
              i === 0
                ? "bg-brand-500/20 text-brand-300"
                : "border border-slate-200 text-slate-500 hover:bg-slate-100"
            }`}
          >
            {cat}
          </motion.button>
        ))}
      </div>

      <ul className="grid gap-4 sm:grid-cols-2">
        {allNotes.map((note, i) => (
          <motion.li
            key={note.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.06 }}
            whileHover={{ y: -4 }}
            className="rounded-3xl bg-white p-5 shadow-sm"
          >
            <FileText className="h-8 w-8 text-brand-400" />
            <h2 className="mt-3 font-semibold text-slate-900">{note.title}</h2>
            <p className="text-xs text-slate-500">{note.category}</p>
            <button
              type="button"
              className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-brand-400 hover:text-brand-300"
            >
              <Download className="h-4 w-4" />
              Download PDF
            </button>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
