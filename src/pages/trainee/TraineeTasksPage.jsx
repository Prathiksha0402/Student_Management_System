import { motion } from "framer-motion";
import { todayTasks } from "../../data/mockData";

const allTasks = [
  ...todayTasks,
  {
    id: 3,
    title: "Deploy project to Hostinger",
    deadline: "May 20",
    priority: "high" ,
    status: "assigned" ,
  },
];

const statusStyle = {
  assigned: "bg-slate-500/20 text-slate-300",
  in_progress: "bg-brand-500/20 text-brand-300",
  submitted: "bg-violet-500/20 text-violet-300",
  completed: "bg-emerald-500/20 text-emerald-300",
};

export default function TraineeTasksPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-display text-2xl font-bold text-slate-900">My Tasks</h1>
        <p className="text-slate-600">Assigned work, deadlines & submissions</p>
      </motion.div>

      <ul className="space-y-4">
        {allTasks.map((task, i) => (
          <motion.li
            key={task.id}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.08 }}
            className="rounded-3xl bg-white p-6 shadow-sm"
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2 className="font-display text-lg font-semibold text-slate-900">
                  {task.title}
                </h2>
                <p className="mt-1 text-sm text-slate-500">Due: {task.deadline}</p>
              </div>
              <span
                className={`rounded-lg px-3 py-1 text-xs font-medium capitalize ${statusStyle[task.status]}`}
              >
                {task.status.replace("_", " ")}
              </span>
            </div>
            <button
              type="button"
              className="mt-4 rounded-xl border border-brand-500/30 bg-brand-500/10 px-4 py-2 text-sm font-medium text-brand-300 hover:bg-brand-500/20"
            >
              Upload Submission
            </button>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
