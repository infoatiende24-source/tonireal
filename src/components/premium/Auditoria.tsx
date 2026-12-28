"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const whatYouReceive = [
  {
    icon: "✕",
    title: "Los puntos de fricción",
    desc: "Qué está haciendo que tu negocio pierda tiempo, atención u oportunidades",
  },
  {
    icon: "💡",
    title: "Las oportunidades más claras",
    desc: "Qué puede simplificarse sin perder cercanía con tus clientes",
  },
  {
    icon: "✓",
    title: "Un siguiente paso realista",
    desc: "Una propuesta concreta, honesta y adaptada a tu momento",
  },
];

export default function Auditoria() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [formData, setFormData] = useState({
    nombre: "",
    negocio: "",
    necesidad: "",
  });

  const message = [
    "Hola Toni, me gustaría conversar sobre una posible solución.",
    formData.nombre.trim() && `Nombre: ${formData.nombre.trim()}`,
    formData.negocio.trim() && `Negocio o proyecto: ${formData.negocio.trim()}`,
    formData.necesidad.trim() && `Necesidad: ${formData.necesidad.trim()}`,
  ].filter(Boolean).join("\n");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.necesidad.trim()) return;
    window.open(
      `https://wa.me/34667470862?text=${encodeURIComponent(message)}`,
      "_blank", "noopener,noreferrer"
    );
  };

  return (
    <section
      id="auditoria"
      ref={ref}
      className="relative py-24 sm:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#080808] to-[#050505]" />

      {/* Decorative glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold/[0.02] rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/10 border border-gold/15">
              <span className="text-xs font-medium text-gold-light tracking-wider">
                Sin coste · Sin compromiso
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
              Una primera mirada a{" "}
              <span className="text-gradient-gold">tu actividad</span>
            </h2>

            <p className="text-[#a09888] text-lg leading-relaxed">
              Cuéntame qué te gustaría mejorar: atención, procesos repetitivos,
              organización o un proyecto que quieres desarrollar. Primero
              comprenderemos si puedo ayudarte y qué siguiente paso tiene sentido.
            </p>

            {/* What you receive */}
            <div className="space-y-5">
              {whatYouReceive.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.15 }}
                  className="flex gap-4 items-start group"
                >
                  <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center flex-shrink-0 group-hover:bg-gold/20 transition-colors">
                    <span className="text-gold text-lg">{item.icon}</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#f5f0e8] mb-1">
                      {item.title}
                    </h4>
                    <p className="text-sm text-[#a09888]">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <p className="text-sm text-[#686868] flex items-center gap-2">
              <span className="text-gold">💬</span> Puedes preparar un mensaje para iniciar la conversación por WhatsApp.
            </p>
          </motion.div>

          {/* Right - Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="card-premium p-8 sm:p-10">
              <h3 className="font-display text-2xl font-bold mb-6 text-gradient-gold">
                Cuéntame qué necesitas ordenar
              </h3>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="contact-name" className="block text-sm text-[#a09888] mb-2">Tu nombre (opcional)</label>
                  <input id="contact-name" type="text" autoComplete="given-name" maxLength={100}
                    placeholder="¿Cómo te llamas?" value={formData.nombre}
                    onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-gold/10 focus:border-gold/30 focus:outline-none text-[#f5f0e8] placeholder:text-[#777] transition-colors" />
                </div>
                <div>
                  <label htmlFor="contact-project" className="block text-sm text-[#a09888] mb-2">Negocio o proyecto (opcional)</label>
                  <input id="contact-project" type="text" autoComplete="organization" maxLength={150}
                    placeholder="Tu actividad profesional" value={formData.negocio}
                    onChange={(e) => setFormData({ ...formData, negocio: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-gold/10 focus:border-gold/30 focus:outline-none text-[#f5f0e8] placeholder:text-[#777] transition-colors" />
                </div>
                <div>
                  <label htmlFor="contact-need" className="block text-sm text-[#a09888] mb-2">¿Qué te gustaría mejorar?</label>
                  <textarea id="contact-need" required rows={4} maxLength={700}
                    placeholder="Cuéntame brevemente qué necesitas o qué quieres explorar."
                    value={formData.necesidad}
                    onChange={(e) => setFormData({ ...formData, necesidad: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-gold/10 focus:border-gold/30 focus:outline-none text-[#f5f0e8] placeholder:text-[#777] transition-colors resize-y" />
                </div>
                <p className="text-xs text-[#a09888] leading-relaxed">
                  Tus datos se usan para preparar el mensaje en WhatsApp, no se envían automáticamente.
                  Al continuar, WhatsApp se abrirá con el texto para que puedas revisarlo y decidir si lo envías.
                  No incluyas información íntima, datos de clientes ni datos sanitarios.
                </p>
                <button type="submit" disabled={!formData.necesidad.trim()}
                  className="w-full btn-premium btn-premium-gold justify-center mt-4 disabled:opacity-50 disabled:cursor-not-allowed">
                  Preparar mensaje en WhatsApp →
                </button>
                <div className="text-center text-xs text-[#a09888]">Sin coste · Sin compromiso</div>
              </form>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 cinematic-line" />
    </section>
  );
}
