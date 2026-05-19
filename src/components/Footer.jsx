import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";
import Logo from "../components/Logo";

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-white/10 px-4 py-14 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Logo className="h-8 w-8" textClassName="font-display text-xl font-bold" />
            <p className="mt-4 text-sm leading-relaxed text-slate-700">
              Centralized Student Management System for trainees, trainers,
              admins, and management teams.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="font-display font-semibold text-slate-900">Contact Us</h4>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-brand-400" />
                <a href="tel:+917845548362" className="text-slate-700 transition hover:text-brand-700">
                  +91 78455 48362
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-brand-400" />
                <a href="mailto:info@gradmaze.com" className="text-slate-700 transition hover:text-brand-700">
                  info@gradmaze.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
                <span>Gradmaze IT Hub — India</span>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="font-display font-semibold text-slate-900">Quick Links</h4>
            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              {["Attendance", "Profile", "Notes & Tasks", "Reports"].map((link) => (
                <li key={link}>
                  <a href="#modules" className="transition hover:text-brand-300">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 border-t border-white/10 pt-8 text-center text-xs text-slate-500"
        >
          © {new Date().getFullYear()} Gradmaze IT Hub. All rights reserved.
        </motion.div>
      </div>
    </footer>
  );
}
