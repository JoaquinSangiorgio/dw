import { Brain, Video, Share2, Terminal, ShieldCheck, CheckCircle2 } from "lucide-react"

const cells = [
  {
    title: "Célula Directiva y Estratégica",
    subtitle: "El Cerebro y el Escudo",
    icon: Brain,
    description: "El núcleo donde se define la hoja de ruta. Protegemos el legado y diseñamos la narrativa que domina la conversación.",
    roles: [
      { name: "Dirección Estratégica", desc: "Liderazgo y nexo presencial con el cliente." },
      { name: "Análisis Conductual", desc: "Decodificación de humor social y media training." },
      { name: "Legales & Compliance", desc: "Blindaje jurídico y gestión de crisis de reputación." }
    ],
    accent: "border-[#7c2682]"
  },
  {
    title: "Content Studio",
    subtitle: "La Producción High-Fidelity",
    icon: Video,
    description: "Materializamos ideas con estándares cinematográficos desde nuestro estudio fijo o unidad móvil.",
    roles: [
      { name: "Producción Audiovisual", desc: "Dirección técnica de cámaras, iluminación y sonido." },
      { name: "Postproducción Elite", desc: "Colorimetría, montaje dinámico y narrativa visual." }
    ],
    accent: "border-[#d6246a]"
  },
  {
    title: "Redes y Distribución",
    subtitle: "El Megáfono de Influencia",
    icon: Share2,
    description: "Aseguramos que el mensaje llegue al destino correcto con la máxima tasa de conversión.",
    roles: [
      { name: "Guionismo Persuasivo", desc: "Estructura técnica para grabaciones ágiles." },
      { name: "Community Management", desc: "Moderación táctica y gestión de comunidades." },
      { name: "Traffic Management", desc: "Optimización de pauta para alcance máximo." }
    ],
    accent: "border-[#f58220]"
  },
  {
    title: "Tech & Security",
    subtitle: "La Infraestructura Crítica",
    icon: Terminal,
    description: "El brazo tecnológico que nos diferencia. Construimos fortalezas digitales, no solo perfiles.",
    roles: [
      { name: "Desarrollo Full-Stack", desc: "Apps a medida y plataformas institucionales." },
      { name: "Ciberseguridad Activa", desc: "Pentesting, blindaje de cuentas y hardening." }
    ],
    accent: "border-slate-900"
  }
]

export default function NosotrosPage() {
  return (
    <main className="bg-[#f8f9fa] pt-32 pb-24 text-slate-900">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* --- HEADER DE PÁGINA --- */}
        <div className="max-w-4xl mb-32">
          <span className="font-mono text-[10px] font-black uppercase tracking-[0.4em] text-[#d6246a]">
            Estructura Organizacional
          </span>
          <h1 className="mt-6 text-5xl md:text-8xl font-black uppercase tracking-tighter leading-none italic">
            Nuestra <br />
            <span className="font-light serif text-slate-400 not-italic">Arquitectura.</span>
          </h1>
          <p className="mt-10 text-xl text-slate-500 font-light leading-relaxed max-w-2xl">
            No somos una agencia convencional. Operamos bajo un modelo de <strong>Células Tácticas</strong> integradas, diseñadas para responder con precisión quirúrgica a desafíos de alta complejidad.
          </p>
        </div>

        {/* --- CÉLULAS TÁCTICAS --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-slate-200 border border-slate-200">
          {cells.map((cell, i) => (
            <div key={i} className="bg-white p-12 lg:p-16 flex flex-col group transition-all hover:bg-slate-50">
              <div className={`h-1 w-20 mb-12 ${cell.accent} border-t-4`} />
              
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h2 className="text-xs font-black uppercase tracking-[0.3em] text-slate-400 mb-2">{cell.subtitle}</h2>
                  <h3 className="text-3xl font-black uppercase tracking-tighter text-slate-900 leading-none">
                    {cell.title}
                  </h3>
                </div>
                <cell.icon size={32} strokeWidth={1} className="text-slate-300 group-hover:text-slate-900 transition-colors" />
              </div>

              <p className="text-slate-500 font-light leading-relaxed mb-10 text-lg">
                {cell.description}
              </p>

              <div className="mt-auto space-y-6">
                {cell.roles.map((role, idx) => (
                  <div key={idx} className="flex items-start gap-4 group/item">
                    <div className="mt-1">
                      <CheckCircle2 size={14} className="text-slate-200 group-hover/item:text-[#f58220] transition-colors" />
                    </div>
                    <div>
                      <p className="text-[11px] font-black uppercase tracking-widest text-slate-900">{role.name}</p>
                      <p className="text-xs text-slate-400 font-light mt-1">{role.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* --- BANNER DE CIERRE: CONFIDENCIALIDAD --- */}
        <div className="mt-32 p-12 bg-slate-950 text-white flex flex-col md:flex-row items-center justify-between gap-12 relative overflow-hidden">
           <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <ShieldCheck className="text-[#f58220]" size={20} />
                <span className="text-[10px] font-bold uppercase tracking-[0.4em]">Protocolo de Discreción</span>
              </div>
              <h4 className="text-3xl font-black uppercase tracking-tighter italic">Compromiso de Confidencialidad</h4>
              <p className="text-slate-400 max-w-xl mt-4 font-light text-sm uppercase tracking-widest leading-relaxed">
                Toda operación dentro de Digital Way está bajo acuerdos de confidencialidad estrictos (NDA). Protegemos su información como nuestra propia reputación.
              </p>
           </div>
           <div className="h-40 w-40 absolute -right-10 top-0 opacity-5">
              <Brain size={200} />
           </div>
        </div>

      </div>
    </main>
  )
}