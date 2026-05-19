import SwipeAttendance from "../../components/dashboard/SwipeAttendance";
import { traineeAttendance } from "../../data/mockData";

export default function AttendancePortalPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-slate-800">Attendance</h1>
        <p className="text-slate-500">
          Monthly: {traineeAttendance.percentage}% · {traineeAttendance.present}/
          {traineeAttendance.total} days
        </p>
      </div>

      {traineeAttendance.percentage < 75 && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          Your attendance is below 75%. Please meet your trainer.
        </div>
      )}

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="grid gap-4 sm:grid-cols-2">
          <SwipeAttendance mode="check-in" />
          <SwipeAttendance mode="check-out" />
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="font-semibold text-slate-800">This month</h2>
        <div className="mt-4 grid grid-cols-7 gap-1 text-center text-xs">
          {Array.from({ length: 28 }, (_, i) => {
            const present = i % 5 !== 0;
            return (
              <div
                key={i}
                className={`rounded-lg py-2 ${present ? "bg-emerald-100 text-emerald-800" : "bg-red-100 text-red-800"}`}
              >
                {i + 1}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
