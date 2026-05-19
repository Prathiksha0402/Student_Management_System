import { motion } from "framer-motion";


export default function PlaceholderPage({ title, description }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto max-w-2xl rounded-3xl glass p-12 text-center"
    >
      <h1 className="font-display text-2xl font-bold text-white">{title}</h1>
      <p className="mt-3 text-slate-400">
        {description ?? "This section is ready for backend integration."}
      </p>
    </motion.div>
  );
}
