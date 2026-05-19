import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Rocket } from "lucide-react";

export default function CTA() {
  return (
    <section className="px-4 py-16 sm:px-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-brand-600 via-brand-500 to-indigo-600 bg-[length:200%_auto] animate-gradient-shift" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.06\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-50" />
        <div className="relative px-8 py-14 text-center sm:px-12 sm:py-16">
          <motion.div
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 backdrop-blur"
          >
            <Rocket className="h-8 w-8 text-white" />
          </motion.div>
          <h2 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">
            Ready to digitize Gradmaze IT Hub?
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-slate-700">
            Automate attendance, centralize fees, and empower trainers and
            trainees with a premium, mobile-friendly experience.
          </p>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
            <Link
              to="/login"
              className="mt-8 inline-block rounded-2xl bg-white px-8 py-4 font-display font-bold text-brand-700 shadow-xl"
            >
              Start Your Journey
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
