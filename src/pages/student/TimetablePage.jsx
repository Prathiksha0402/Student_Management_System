import { motion } from "framer-motion";
import { weeklyTimetable } from "../../data/camuPortalData";

export default function TimetablePage() {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display text-2xl font-bold text-slate-800">Lecture Timetable</h1>
        <p className="text-slate-500">Weekly schedule — MyCamu style</p>
      </motion.div>

      <div className="space-y-4">
        {weeklyTimetable.map((day) => (
          <div key={day.day} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-100 bg-brand-50 px-4 py-2 font-semibold text-brand-800">
              {day.day}
            </div>
            {day.slots.length === 0 ? (
              <p className="p-4 text-sm text-slate-400">No classes</p>
            ) : (
              <ul className="divide-y divide-slate-100">
                {day.slots.map((slot, i) => (
                  <li key={i} className="flex flex-wrap items-center gap-4 px-4 py-3 text-sm">
                    <span className="font-mono font-medium text-slate-600">{slot.time}</span>
                    <span className="font-semibold text-slate-800">{slot.subject}</span>
                    <span className="text-slate-500">{slot.room}</span>
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs capitalize text-slate-600">
                      {slot.type}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
