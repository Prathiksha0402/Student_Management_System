import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Search, UserPlus } from "lucide-react";
import { studentsApi } from "../../lib/api";


export default function StudentsPage() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    studentsApi
      .list({ search, limit: "20" })
      .then((res) => setStudents(res.data.data))
      .catch(() => setStudents([]))
      .finally(() => setLoading(false));
  }, [search]);

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900">Admission Management</h1>
          <p className="text-slate-600">Students · enrollments · status</p>
        </div>
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white"
        >
          <UserPlus className="h-4 w-4" />
          Add Student
        </button>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search name, email, ID..."
          className="w-full rounded-xl border border-slate-200 bg-slate-100 py-2.5 pl-10 pr-4 text-slate-900"
        />
      </div>

      <motion.div layout className="overflow-hidden rounded-3xl glass">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-left text-slate-500">
              <th className="p-4">ID</th>
              <th className="p-4">Name</th>
              <th className="p-4 hidden sm:table-cell">Email</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>
          <tbody>
            {loading && (
              <tr>
                <td colSpan={4} className="p-8 text-center text-slate-500">
                  Loading...
                </td>
              </tr>
            )}
            {!loading &&
              students.map((s) => (
                <tr key={s._id} className="border-b border-slate-200 hover:bg-slate-50">
                  <td className="p-4 font-mono text-brand-300">{s.studentId}</td>
                  <td className="p-4 text-slate-900">{s.fullName}</td>
                  <td className="hidden p-4 text-slate-400 sm:table-cell">{s.email}</td>
                  <td className="p-4">
                    <span className="rounded-lg bg-emerald-500/20 px-2 py-0.5 text-xs capitalize text-emerald-300">
                      {s.status}
                    </span>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </motion.div>
    </div>
  );
}
