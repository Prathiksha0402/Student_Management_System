import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookOpen, Plus, Search, X, ChevronDown,
  Users, Clock, IndianRupee, Edit2, Archive, Eye
} from "lucide-react";
import { mockCourses } from "../../data/mockData";

const statusColors = {
  Active: "bg-emerald-100 text-emerald-700 border-emerald-200",
  Upcoming: "bg-brand-100 text-brand-700 border-brand-200",
  Archived: "bg-slate-100 text-slate-600 border-slate-200",
};

const difficultyGradients = {
  Active: "from-emerald-500 to-teal-600",
  Upcoming: "from-brand-500 to-indigo-600",
  Archived: "from-slate-400 to-slate-600",
};

function CourseModal({ course, onClose }) {
  const isNew = !course;
  const [form, setForm] = useState(
    course || { name: "", duration: "", totalFee: "", trainer: "", description: "", status: "Active" }
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-lg rounded-3xl bg-white p-8 shadow-2xl"
      >
        <button onClick={onClose} className="absolute right-5 top-5 rounded-full p-2 text-slate-400 hover:bg-slate-100">
          <X className="h-5 w-5" />
        </button>
        <h2 className="font-display text-xl font-bold text-slate-900">
          {isNew ? "Add New Course" : "Edit Course"}
        </h2>
        <div className="mt-6 space-y-4">
          {[
            { label: "Course Name", key: "name", placeholder: "e.g. MERN Stack" },
            { label: "Duration", key: "duration", placeholder: "e.g. 6 Months" },
            { label: "Total Fee (₹)", key: "totalFee", placeholder: "e.g. 45000" },
            { label: "Assigned Trainer", key: "trainer", placeholder: "Trainer name" },
          ].map(({ label, key, placeholder }) => (
            <div key={key}>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">{label}</label>
              <input
                type="text"
                value={form[key]}
                onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                placeholder={placeholder}
                className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
              />
            </div>
          ))}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">Description</label>
            <textarea
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              rows={3}
              placeholder="Brief course overview..."
              className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">Status</label>
            <div className="relative">
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
                className="w-full appearance-none rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 focus:border-brand-500 focus:outline-none"
              >
                <option>Active</option>
                <option>Upcoming</option>
                <option>Archived</option>
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            </div>
          </div>
        </div>
        <div className="mt-6 flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 rounded-xl border border-slate-200 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            onClick={onClose}
            className="flex-1 rounded-xl bg-gradient-to-r from-brand-500 to-brand-600 py-2.5 text-sm font-semibold text-white hover:from-brand-600 hover:to-brand-700"
          >
            {isNew ? "Create Course" : "Save Changes"}
          </button>
        </div>
      </motion.div>
    </div>
  );
}

export default function CoursesPage() {
  const [courses, setCourses] = useState(mockCourses);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [modal, setModal] = useState(null); // null | "new" | course object

  const filtered = courses.filter((c) => {
    const matchSearch = c.name.toLowerCase().includes(search.toLowerCase()) || c.trainer.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "All" || c.status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <AnimatePresence>
        {modal !== null && (
          <CourseModal course={modal === "new" ? null : modal} onClose={() => setModal(null)} />
        )}
      </AnimatePresence>

      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">Course Management</h1>
          <p className="text-slate-500">Manage institute courses, durations, fees and trainers</p>
        </div>
        <button
          onClick={() => setModal("new")}
          className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-brand-500 to-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-500/30 hover:from-brand-600 hover:to-brand-700"
        >
          <Plus className="h-4 w-4" /> Add Course
        </button>
      </motion.div>

      {/* Stats Row */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="grid grid-cols-3 gap-4">
        {[
          { label: "Total Courses", value: courses.length, color: "text-slate-900" },
          { label: "Active", value: courses.filter((c) => c.status === "Active").length, color: "text-emerald-600" },
          { label: "Total Enrolled", value: courses.reduce((s, c) => s + c.enrolled, 0), color: "text-brand-600" },
        ].map((s) => (
          <div key={s.label} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm text-center">
            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
            <p className="mt-0.5 text-xs text-slate-500">{s.label}</p>
          </div>
        ))}
      </motion.div>

      {/* Filters */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search courses or trainers..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-4 text-sm text-slate-900 shadow-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
          />
        </div>
        <div className="flex gap-2">
          {["All", "Active", "Upcoming", "Archived"].map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`rounded-xl border px-4 py-2 text-sm font-medium transition ${
                statusFilter === s
                  ? "border-brand-500 bg-brand-50 text-brand-700"
                  : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Course Grid */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((course, i) => (
          <motion.div
            key={course.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 * i }}
            className="group relative rounded-3xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md hover:border-brand-200 transition-all"
          >
            {/* Top accent bar */}
            <div className={`absolute top-0 left-6 right-6 h-1 rounded-b-full bg-gradient-to-r ${difficultyGradients[course.status]}`} />

            <div className="mt-3 flex items-start justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-50 to-brand-100">
                <BookOpen className="h-6 w-6 text-brand-600" />
              </div>
              <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${statusColors[course.status]}`}>
                {course.status}
              </span>
            </div>

            <h3 className="mt-4 font-display text-lg font-bold text-slate-900">{course.name}</h3>
            <p className="mt-1 text-sm text-slate-500 line-clamp-2">{course.description}</p>

            <div className="mt-4 grid grid-cols-3 gap-3">
              <div className="rounded-xl bg-slate-50 p-2 text-center">
                <Clock className="mx-auto h-4 w-4 text-slate-400" />
                <p className="mt-1 text-xs font-medium text-slate-700">{course.duration}</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-2 text-center">
                <IndianRupee className="mx-auto h-4 w-4 text-slate-400" />
                <p className="mt-1 text-xs font-medium text-slate-700">₹{(course.totalFee / 1000).toFixed(0)}k</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-2 text-center">
                <Users className="mx-auto h-4 w-4 text-slate-400" />
                <p className="mt-1 text-xs font-medium text-slate-700">{course.enrolled}</p>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-100 text-xs font-bold text-brand-700">
                {course.trainer.split(" ").map((n) => n[0]).join("")}
              </div>
              <p className="text-sm text-slate-600">{course.trainer}</p>
            </div>

            <div className="mt-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button
                onClick={() => setModal(course)}
                className="flex-1 flex items-center justify-center gap-1 rounded-xl bg-brand-50 py-2 text-xs font-medium text-brand-700 hover:bg-brand-100"
              >
                <Edit2 className="h-3.5 w-3.5" /> Edit
              </button>
              <button className="flex-1 flex items-center justify-center gap-1 rounded-xl bg-slate-50 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100">
                <Eye className="h-3.5 w-3.5" /> View
              </button>
              <button className="flex items-center justify-center rounded-xl bg-slate-50 px-3 py-2 text-xs font-medium text-slate-400 hover:bg-red-50 hover:text-red-500">
                <Archive className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 text-slate-400">
          <BookOpen className="h-12 w-12 mb-3 opacity-40" />
          <p className="font-medium">No courses found</p>
          <p className="text-sm">Try adjusting your search or filters</p>
        </div>
      )}
    </div>
  );
}
