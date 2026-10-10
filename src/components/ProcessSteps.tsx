"use client";

import { motion } from "framer-motion";
import { processSteps } from "@/lib/data";

export default function ProcessSteps() {
  return (
    <div className="relative grid grid-cols-1 gap-10 sm:grid-cols-3">
      <div className="absolute left-0 right-0 top-8 hidden h-px bg-white/10 sm:block" />
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: "left" }}
        className="absolute left-0 right-0 top-8 hidden h-px grad-brand sm:block"
      />
      {processSteps.map((step, i) => (
        <motion.div
          key={step.num}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative text-center"
        >
          <div className="relative z-10 mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full grad-brand font-heading text-xl font-extrabold text-white shadow-lg shadow-red-500/30">
            {step.num}
          </div>
          <h3 className="mb-2 text-lg font-semibold text-white">{step.title}</h3>
          <p className="mx-auto max-w-xs text-sm text-invert-muted">{step.desc}</p>
        </motion.div>
      ))}
    </div>
  );
}
