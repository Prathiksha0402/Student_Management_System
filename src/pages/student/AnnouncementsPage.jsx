import { useEffect, useState } from "react";
import api from "../../lib/api";
import { categoryColors } from "../../data/camuPortalData";


export default function AnnouncementsPage() {
  const [items, setItems] = useState([]);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    api
      .get("/announcements", { params: filter !== "all" ? { category: filter } : {} })
      .then((res) => setItems(res.data.data))
      .catch(() => setItems([]));
  }, [filter]);

  const categories = ["all", "fees", "attendance", "holiday", "exam", "event", "general"];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-slate-800">Alerts & Announcements</h1>
        <p className="text-slate-500">Real-time campus updates — fees, holidays, exams & events</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setFilter(c)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium capitalize ${
              filter === c ? "bg-brand-600 text-white" : "bg-white text-slate-600 border border-slate-200"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <ul className="space-y-3">
        {items.map((a) => (
          <li
            key={a._id}
            className={`rounded-2xl border p-4 shadow-sm ${categoryColors[a.category] || categoryColors.general}`}
          >
            {a.isPinned && (
              <span className="mb-2 inline-block rounded bg-white/60 px-2 py-0.5 text-xs font-bold">
                PINNED
              </span>
            )}
            <p className="font-semibold">{a.title}</p>
            <p className="mt-1 text-sm">{a.message}</p>
            <p className="mt-2 text-xs opacity-70">
              {new Date(a.createdAt).toLocaleString()}
            </p>
          </li>
        ))}
        {!items.length && (
          <p className="text-center text-slate-500 py-12">No announcements. Run server seed.</p>
        )}
      </ul>
    </div>
  );
}
