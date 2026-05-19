/** MyCamu-style portal data (fallback when API unavailable) */

export const portalServices = [
  { id: "attendance", label: "Attendance", icon: "attendance", to: "/dashboard/student/attendance", color: "bg-emerald-500" },
  { id: "timetable", label: "Timetable", icon: "timetable", to: "/dashboard/student/timetable", color: "bg-blue-500" },
  { id: "fees", label: "Fees & Billing", icon: "fees", to: "/dashboard/student/fees", color: "bg-amber-500" },
  { id: "assignments", label: "Assignments", icon: "assignments", to: "/dashboard/student/challenges", color: "bg-violet-500" },
  { id: "modules", label: "Learning", icon: "modules", to: "/dashboard/student/modules", color: "bg-indigo-500" },
  { id: "exams", label: "Exams & Results", icon: "exams", to: "/dashboard/student/exams", color: "bg-rose-500" },
  { id: "leave", label: "Apply Leave", icon: "leave", to: "/dashboard/student/leave", color: "bg-teal-500" },
  { id: "messages", label: "Messages", icon: "messages", to: "/dashboard/student/messages", color: "bg-cyan-500" },
  { id: "calendar", label: "Events", icon: "calendar", to: "/dashboard/student/calendar", color: "bg-orange-500" },
  { id: "certificates", label: "Certificates", icon: "certificates", to: "/dashboard/student/certificates", color: "bg-pink-500" },
  { id: "profile", label: "My Profile", icon: "profile", to: "/dashboard/student/profile", color: "bg-slate-600" },
  { id: "announcements", label: "Alerts", icon: "alerts", to: "/dashboard/student/announcements", color: "bg-red-500" },
];

export const weeklyTimetable = [
  { day: "Monday", slots: [{ time: "09:00–10:30", subject: "React.js", room: "Lab 2", type: "lecture" }, { time: "11:00–12:30", subject: "Node.js APIs", room: "Lab 2", type: "lab" }] },
  { day: "Tuesday", slots: [{ time: "09:00–10:30", subject: "MongoDB", room: "Lab 1", type: "lecture" }] },
  { day: "Wednesday", slots: [{ time: "09:00–10:30", subject: "Express.js", room: "Lab 2", type: "lab" }, { time: "14:00–15:30", subject: "Soft Skills", room: "Hall A", type: "workshop" }] },
  { day: "Thursday", slots: [{ time: "10:00–12:00", subject: "Project Workshop", room: "Lab 3", type: "workshop" }] },
  { day: "Friday", slots: [{ time: "09:00–11:00", subject: "Mock Interview Prep", room: "Hall B", type: "lecture" }] },
  { day: "Saturday", slots: [] },
];

export const examSchedule = [
  { subject: "MERN Stack — Module Test 1", date: "May 28, 2026", time: "10:00 AM", type: "Internal", status: "upcoming" },
  { subject: "JavaScript Fundamentals", date: "May 10, 2026", time: "10:00 AM", type: "Internal", status: "completed", result: "82%" },
  { subject: "Database Design", date: "Apr 22, 2026", time: "2:00 PM", type: "Internal", status: "completed", result: "76%" },
];

export const instituteEvents = [
  { title: "Industry Expert Talk — AWS", date: "2026-05-22", type: "event" },
  { title: "Batch A — Project Review", date: "2026-05-25", type: "academic" },
  { title: "Summer Break", date: "2026-06-15", type: "holiday" },
];

export const categoryColors: Record<string, string> = {
  fees: "border-amber-200 bg-amber-50 text-amber-800",
  attendance: "border-emerald-200 bg-emerald-50 text-emerald-800",
  holiday: "border-blue-200 bg-blue-50 text-blue-800",
  exam: "border-rose-200 bg-rose-50 text-rose-800",
  event: "border-violet-200 bg-violet-50 text-violet-800",
  general: "border-slate-200 bg-slate-50 text-slate-800",
};
