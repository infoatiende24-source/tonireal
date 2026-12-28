"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const principles = [
  { title: "Escucha", label: "Comprender antes de proponer", icon: "◌" },
  { title: "Claridad", label: "Soluciones con un propósito real", icon: "↗" },
  { title: "Autonomía", label: "La tecnología a tu servicio", icon: "∞" },
];

export default function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });
  return (
    <section ref={ref} aria-label="Principios de trabajo" className="relative py-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#0a0a08] to-[#050505]" />
      <div className="relative z-10 max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        {principles.map((item, i) => (
          <motion.div key={item.title} initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: .5, delay: i * .12 }}
            className="flex flex-col items-center text-center p-8 rounded-2xl border border-gold/10">
            <span aria-hidden="true" className="text-2xl mb-3 text-gold-light">{item.icon}</span>
            <h2 className="text-3xl font-display font-bold text-gradient-gold">{item.title}</h2>
            <p className="mt-3 text-sm text-[#a09888]">{item.label}</p>
          </motion.div>
        ))}
      </div>
      <div className="absolute bottom-0 left-0 right-0 cinematic-line" />
    </section>
  );
}
