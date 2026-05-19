import { examSchedule } from "../../data/camuPortalData";

export default function ExamsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-slate-800">Exams & Results</h1>
        <p className="text-slate-500">Schedules and published results</p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left text-slate-600">
            <tr>
              <th className="p-4">Subject</th>
              <th className="p-4">Date</th>
              <th className="p-4 hidden sm:table-cell">Time</th>
              <th className="p-4">Status</th>
              <th className="p-4">Result</th>
            </tr>
          </thead>
          <tbody>
            {examSchedule.map((e) => (
              <tr key={e.subject} className="border-t border-slate-100">
                <td className="p-4 font-medium text-slate-800">{e.subject}</td>
                <td className="p-4 text-slate-600">{e.date}</td>
                <td className="hidden p-4 text-slate-600 sm:table-cell">{e.time}</td>
                <td className="p-4">
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                      e.status === "upcoming"
                        ? "bg-amber-100 text-amber-800"
                        : "bg-emerald-100 text-emerald-800"
                    }`}
                  >
                    {e.status}
                  </span>
                </td>
                <td className="p-4 font-semibold text-brand-700">{e.result || "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
