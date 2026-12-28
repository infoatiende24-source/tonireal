"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const projects = [
  {
    title: "Flujo del Día",
    label: "Agenda consciente · demostración",
    text: "Una brújula simbólica para organizar el día, revisar la semana y observar tus prioridades sin decidir por ti.",
    href: "https://flowdeldia.vercel.app/",
    icon: "☾",
  },
  {
    title: "El Reflejo",
    label: "Autoconocimiento · primera experiencia",
    text: "Un espacio de reflexión desde cinco dimensiones humanas: intención, pensamiento, emoción, acción y vida cotidiana.",
    href: "https://elreflejo.vercel.app/",
    icon: "✧",
  },
];

export default function Projects() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });
  return (
    <section id="proyectos" ref={ref} className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#0a0908] to-[#050505]" />
      <div className="relative max-w-6xl mx-auto px-6 space-y-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: .6 }} className="text-center space-y-4">
          <p className="text-xs uppercase tracking-widest text-gold-light">Aplicaciones para personas y profesionales</p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold">
            Tecnología para <span className="text-gradient-gold">acompañar</span>
          </h2>
          <p className="text-[#a09888] text-lg max-w-3xl mx-auto leading-relaxed">
            Desarrollo experiencias digitales de tarot, astrología, mindfulness y autoconocimiento.
            Si eres profesional o tienes una comunidad, podemos explorar herramientas que respeten tu identidad y complementen tu trabajo humano.
          </p>
        </motion.div>
        <motion.article initial={{ opacity: 0, y: 24 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: .6 }} className="card-premium relative overflow-hidden flex flex-col gap-5 border border-gold/30">
          <div className="absolute inset-0 pointer-events-none bg-gradient-to-br from-gold/10 via-transparent to-transparent" aria-hidden="true" />
          <div className="relative flex flex-col gap-5">
            <p className="text-xs tracking-wider uppercase text-gold">Nueva experiencia integrada · demostración</p>
            <h3 className="font-display text-3xl sm:text-4xl font-bold text-[#f5f0e8]">El Reflejo <span className="text-gradient-gold">· Flujo del Día</span></h3>
            <p className="text-[#f5f0e8] text-lg leading-relaxed">Una IA que no piensa por ti. Te ayuda a descubrir cómo piensas cuando nadie piensa por ti.</p>
            <p className="text-[#a09888] leading-relaxed max-w-3xl">Explora los ciclos lunares, reflexiona desde cinco dimensiones y conserva tu propia historia. Una primera experiencia que podemos adaptar a profesionales del tarot, la astrología y el autoconocimiento. La guía actual es automática, no generativa.</p>
            <a href="https://elreflejovivo.vercel.app/" target="_blank" rel="noopener noreferrer" className="btn-premium btn-premium-gold self-start inline-flex">Explorar la experiencia integrada ↗</a>
          </div>
        </motion.article>
        <p className="text-center text-[#a09888] text-sm">También puedes explorar las dos experiencias originales.</p>
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <motion.article key={project.title} initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: .6, delay: i * .12 }}
              className="card-premium flex flex-col gap-5">
              <div aria-hidden="true" className="w-14 h-14 rounded-2xl bg-gold/10 flex items-center justify-center text-3xl text-gold-light">{project.icon}</div>
              <p className="text-xs tracking-wider uppercase text-gold">{project.label}</p>
              <h3 className="font-display text-2xl font-bold text-[#f5f0e8]">{project.title}</h3>
              <p className="text-sm text-[#a09888] leading-relaxed flex-1">{project.text}</p>
              <a href={project.href} target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-light font-medium">Explorar {project.title} ↗</a>
            </motion.article>
          ))}
        </div>
        <div className="rounded-2xl border border-gold/15 p-7 sm:p-10 text-center bg-gold/[0.03] space-y-5">
          <h3 className="font-display text-2xl text-[#f5f0e8] font-semibold">Tu conocimiento, tu identidad</h3>
          <p className="text-[#a09888] max-w-2xl mx-auto">Agenda, herramientas de reflexión y asistentes personalizados son posibilidades que podemos valorar juntos. No sustituyen consultas humanas ni prometen resultados.</p>
          <a className="btn-premium btn-premium-gold inline-flex" href={`https://wa.me/34667470862?text=${encodeURIComponent("Hola Toni, me gustaría explorar una aplicación para mi comunidad o actividad profesional.")}`} target="_blank" rel="noopener noreferrer">Hablemos de tu idea</a>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 cinematic-line" />
    </section>
  );
}
