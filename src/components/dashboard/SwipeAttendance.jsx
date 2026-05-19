import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { CheckCircle2, LogOut } from "lucide-react";
import { useState } from "react";



export default function SwipeAttendance({
  mode = "check-in",
  onComplete,
}) {
  const [done, setDone] = useState(false);
  const x = useMotionValue(0);
  const maxDrag = 160;
  const progress = useTransform(x, [0, maxDrag], [0, 1]);
  const labelOpacity = useTransform(progress, [0, 0.5], [1, 0]);

  const isCheckIn = mode === "check-in";
  const label = isCheckIn ? "Swipe to Check In" : "Swipe to Check Out";

  const handleDragEnd = () => {
    if (x.get() >= maxDrag * 0.85) {
      animate(x, maxDrag, { type: "spring", stiffness: 400, damping: 30 });
      setDone(true);
      onComplete?.();
    } else {
      animate(x, 0, { type: "spring", stiffness: 400, damping: 30 });
    }
  };

  return (
    <div className="space-y-2">
      <p className="text-xs font-medium text-slate-500">{label}</p>
      <motion.div
        className={`relative flex h-14 items-center overflow-hidden rounded-2xl ${
          done
            ? "bg-emerald-500/20"
            : isCheckIn
              ? "bg-gradient-to-r from-brand-600/40 to-brand-500/20"
              : "bg-gradient-to-r from-amber-600/30 to-orange-500/20"
        }`}
      >
        <motion.span
          style={{ opacity: done ? 0 : labelOpacity }}
          className="pointer-events-none absolute inset-0 flex items-center justify-center text-sm font-medium text-slate-300"
        >
          {done ? "Done" : `${label} →`}
        </motion.span>
        {done ? (
          <div className="flex w-full items-center justify-center gap-2 text-sm font-semibold text-emerald-400">
            <CheckCircle2 className="h-5 w-5" />
            {isCheckIn ? "Checked in successfully" : "Checked out successfully"}
          </div>
        ) : (
          <motion.div
            drag="x"
            dragConstraints={{ left: 0, right: maxDrag }}
            dragElastic={0.05}
            style={{ x }}
            onDragEnd={handleDragEnd}
            className={`z-10 ml-1 flex h-12 w-12 cursor-grab items-center justify-center rounded-xl shadow-lg active:cursor-grabbing ${
              isCheckIn
                ? "bg-gradient-to-br from-brand-400 to-brand-600"
                : "bg-gradient-to-br from-amber-400 to-orange-600"
            }`}
          >
            {isCheckIn ? (
              <CheckCircle2 className="h-6 w-6 text-white" />
            ) : (
              <LogOut className="h-6 w-6 text-white" />
            )}
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
