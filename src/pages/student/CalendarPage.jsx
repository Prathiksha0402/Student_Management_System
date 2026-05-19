import { instituteEvents } from "../../data/camuPortalData";

export default function CalendarPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-slate-800">Events & Holidays</h1>
        <p className="text-slate-500">Institute calendar</p>
      </div>
      <ul className="space-y-3">
        {instituteEvents.map((ev) => (
          <li
            key={ev.title}
            className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
          >
            <div className="flex h-14 w-14 flex-col items-center justify-center rounded-xl bg-brand-50 text-brand-700">
              <span className="text-xs font-bold">
                {new Date(ev.date).toLocaleString("en", { month: "short" })}
              </span>
              <span className="text-lg font-bold">{new Date(ev.date).getDate()}</span>
            </div>
            <div>
              <p className="font-semibold text-slate-800">{ev.title}</p>
              <p className="text-sm capitalize text-slate-500">{ev.type}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
