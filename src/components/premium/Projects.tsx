import {
  ArrowUpRight, CalendarDays, CarFront, CircuitBoard, Globe, HeartHandshake,
  MessageCircle, Moon, Scissors, Sparkles, Stethoscope, Waves, Zap,
  type LucideIcon,
} from "lucide-react";

type PortfolioProject = {
  title: string;
  sector: string;
  text: string;
  focus: string;
  href?: string;
  icon: LucideIcon;
};

const businesses: PortfolioProject[] = [
  {
    title: "Atiende24",
    sector: "Atención y organización",
    text: "Una propuesta de atención digital para clínicas: ordenar consultas, facilitar la gestión de citas y reducir interrupciones.",
    focus: "WhatsApp Business · atención al cliente",
    href: "https://atiende24.netlify.app/",
    icon: MessageCircle,
  },
  {
    title: "Style IA Studio",
    sector: "Peluquería y estética",
    text: "Una experiencia visual para explorar cambios de estilo y facilitar la conversación entre el profesional y sus clientes.",
    focus: "Diseño web · prueba visual de estilos",
    href: "https://style-studio-ia.vercel.app/",
    icon: Scissors,
  },
  {
    title: "Web para profesionales de la electricidad",
    sector: "Servicios e instalaciones",
    text: "Diseño de una presencia digital para presentar especialidades, explicar servicios y facilitar la solicitud de información o presupuestos.",
    focus: "Web profesional · servicios · contacto",
    icon: Zap,
  },
  {
    title: "Web para clínica dental",
    sector: "Salud y atención al paciente",
    text: "Prototipo de web para explicar tratamientos y organizar información de contacto, sin gestionar datos clínicos en la demostración.",
    focus: "Web sectorial · estructura de servicios",
    icon: Stethoscope,
  },
  {
    title: "Catálogo de automoción",
    sector: "Comercio y movilidad",
    text: "Concepto de escaparate digital para presentar vehículos, sus características y facilitar consultas sobre disponibilidad.",
    focus: "Catálogo · fichas de producto",
    icon: CarFront,
  },
  {
    title: "Servicios para hogares",
    sector: "Hogar y bienestar",
    text: "Experiencia web que ayuda a explicar un servicio de forma clara, desde una primera valoración hasta sus distintas etapas.",
    focus: "Diseño web · presentación de servicios",
    icon: HeartHandshake,
  },
];

const wellbeing: PortfolioProject[] = [
  {
    title: "Flujo del Día",
    sector: "Agenda consciente",
    text: "Una brújula simbólica para organizar el día, revisar la semana y observar tus prioridades sin decidir por ti.",
    focus: "Ciclos · agenda personal",
    href: "https://flowdeldia.vercel.app/",
    icon: Moon,
  },
  {
    title: "El Reflejo",
    sector: "Autoconocimiento",
    text: "Un espacio de reflexión desde cinco dimensiones humanas: intención, pensamiento, emoción, acción y vida cotidiana.",
    focus: "Reflexión · experiencia digital",
    href: "https://elreflejo.vercel.app/",
    icon: Waves,
  },
  {
    title: "Oráculos digitales",
    sector: "Tarot y divulgación",
    text: "Exploraciones de interfaces para acercar la metodología de un profesional a su comunidad, con lecturas simbólicas y herramientas digitales.",
    focus: "Tarot · personalización · comunidad",
    icon: Sparkles,
  },
];

function ProjectCard({ project }: { project: PortfolioProject }) {
  const Icon = project.icon;
  const message = encodeURIComponent("Hola Toni, me gustaría conocer tu ejemplo de " + project.title + ".");
  return (
    <article className="card-premium !p-6 sm:!p-7 flex flex-col gap-5">
      <div className="relative min-h-24 rounded-xl overflow-hidden border border-gold/15 bg-gradient-to-br from-gold/10 via-[#10100e] to-[#090909] flex items-center justify-between p-4">
        <span className="flex items-center justify-center w-14 h-14 rounded-xl border border-gold/20 bg-black/25 text-gold" aria-hidden="true">
          <Icon className="w-7 h-7" strokeWidth={1.5} />
        </span>
        <span className="flex flex-col items-end gap-2 text-right" aria-hidden="true">
          <span className="h-px bg-gold/50 w-20" />
          <span className="h-px bg-gold/25 w-14" />
          <span className="h-px bg-gold/15 w-10" />
        </span>
      </div>
      <div className="flex flex-wrap gap-2 items-center">
        <span className="text-[11px] uppercase tracking-wider text-gold-light">{project.sector}</span>
        <span className="rounded-full border border-gold/20 px-2.5 py-1 text-[10px] tracking-wide text-[#d3c7b1]">
          {project.href ? "Demo pública" : "Prototipo · consulta privada"}
        </span>
      </div>
      <h4 className="font-display text-2xl font-bold text-[#f5f0e8] leading-snug">{project.title}</h4>
      <p className="text-sm text-[#b8afa0] leading-relaxed flex-1">{project.text}</p>
      <p className="text-xs text-[#b8afa0] border-t border-gold/10 pt-4">{project.focus}</p>
      <a
        href={project.href ?? `https://wa.me/34667470862?text=${message}`}
        target="_blank" rel="noopener noreferrer"
        className="inline-flex items-center gap-2 self-start py-2 text-sm text-gold-light font-semibold hover:text-[#fff1c8] focus-visible:outline-2 focus-visible:outline-offset-4"
        aria-label={project.href ? `Abrir demostración de ${project.title} en otra pestaña` : `Consultar ejemplo de ${project.title} por WhatsApp`}
      >
        {project.href ? "Ver demostración" : "Consultar ejemplo"} <ArrowUpRight size={16} aria-hidden="true" />
      </a>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="proyectos" className="relative scroll-mt-24 py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#0a0908] to-[#050505]" />
      <div className="relative max-w-6xl mx-auto px-6 space-y-14 sm:space-y-20">
        <div className="text-center space-y-5">
          <p className="text-xs uppercase tracking-widest text-gold-light">Portfolio · ejemplos y posibilidades</p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold">
            Soluciones que <span className="text-gradient-gold">puedes explorar</span>
          </h2>
          <p className="text-[#b8afa0] text-lg max-w-3xl mx-auto leading-relaxed">
            He desarrollado diferentes experiencias digitales para mostrar cómo la tecnología puede adaptarse a las necesidades de cada actividad.
            No son soluciones cerradas: son puntos de partida para conversar y crear algo que realmente te sirva.
          </p>
          <p className="text-sm max-w-3xl mx-auto leading-relaxed text-[#b8afa0] border border-gold/15 rounded-2xl bg-gold/[0.03] p-4 sm:p-5">
            Esta selección reúne demostraciones, conceptos y proyectos propios. No constituye una relación de clientes, trabajos contratados ni resultados comerciales verificados.
            Las funciones pueden requerir adaptación antes de utilizarse en un negocio real.
          </p>
          <nav aria-label="Categorías del portfolio" className="flex flex-wrap justify-center gap-3 pt-1">
            <a href="#portfolio-negocios" className="inline-flex gap-2 items-center border border-gold/20 rounded-full px-4 py-2.5 text-sm text-gold-light hover:bg-gold/10"><Globe size={16} aria-hidden="true"/> Negocios y profesionales</a>
            <a href="#portfolio-bienestar" className="inline-flex gap-2 items-center border border-gold/20 rounded-full px-4 py-2.5 text-sm text-gold-light hover:bg-gold/10"><Sparkles size={16} aria-hidden="true"/> Autoconocimiento y bienestar</a>
          </nav>
        </div>

        <div id="portfolio-negocios" className="scroll-mt-24 space-y-6">
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-widest text-gold">01 · Negocios y profesionales</p>
            <h3 className="font-display text-2xl sm:text-3xl text-[#f5f0e8] font-semibold">Digitalizar lo que tiene sentido</h3>
            <p className="text-[#b8afa0] max-w-3xl">Ejemplos de webs, atención al cliente y organización de procesos en distintos sectores.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {businesses.map((project) => <ProjectCard key={project.title} project={project} />)}
          </div>
        </div>

        <div id="portfolio-bienestar" className="scroll-mt-24 space-y-6">
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-widest text-gold">02 · Autoconocimiento y bienestar</p>
            <h3 className="font-display text-2xl sm:text-3xl text-[#f5f0e8] font-semibold">Tecnología para acompañar</h3>
            <p className="text-[#b8afa0] max-w-3xl">Proyectos de reflexión, aprendizaje y exploración simbólica que complementan la experiencia humana.</p>
          </div>
          <article className="card-premium relative overflow-hidden flex flex-col gap-5 border border-gold/30">
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-br from-gold/10 via-transparent to-transparent" aria-hidden="true" />
            <div className="relative flex flex-col gap-5">
              <span className="inline-flex items-center gap-2 text-xs tracking-wider uppercase text-gold"><CalendarDays size={16} aria-hidden="true" /> Experiencia integrada · demostración</span>
              <h4 className="font-display text-3xl sm:text-4xl font-bold text-[#f5f0e8]">El Reflejo <span className="text-gradient-gold">· Flujo del Día</span></h4>
              <p className="text-[#f5f0e8] text-lg leading-relaxed">Una IA que no piensa por ti. Te ayuda a descubrir cómo piensas cuando nadie piensa por ti.</p>
              <p className="text-[#b8afa0] leading-relaxed max-w-3xl">Explora los ciclos lunares, reflexiona desde cinco dimensiones y conserva tu propia historia. Una primera experiencia que podemos adaptar a profesionales del tarot, la astrología y el autoconocimiento. La guía actual es automática, no generativa.</p>
              <a href="https://elreflejovivo.vercel.app/" target="_blank" rel="noopener noreferrer" className="btn-premium btn-premium-gold self-start inline-flex">Explorar la experiencia integrada <ArrowUpRight size={18} aria-hidden="true"/></a>
            </div>
          </article>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {wellbeing.map((project) => <ProjectCard key={project.title} project={project} />)}
          </div>
        </div>

        <div className="rounded-2xl border border-gold/15 p-7 sm:p-10 text-center bg-gold/[0.03] space-y-5">
          <CircuitBoard size={32} className="mx-auto text-gold" aria-hidden="true" strokeWidth={1.5} />
          <h3 className="font-display text-2xl text-[#f5f0e8] font-semibold">¿Qué te gustaría mejorar?</h3>
          <p className="text-[#b8afa0] max-w-2xl mx-auto">Si alguna de estas posibilidades conecta con tu actividad, podemos explorar juntos qué necesitas realmente. Sin soluciones impuestas, sin compromiso.</p>
          <a className="btn-premium btn-premium-gold inline-flex" href={`https://wa.me/34667470862?text=${encodeURIComponent("Hola Toni, me gustaría hablar sobre una posible solución para mi actividad.")}`} target="_blank" rel="noopener noreferrer">Hablemos de tu idea</a>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 cinematic-line" />
    </section>
  );
}
