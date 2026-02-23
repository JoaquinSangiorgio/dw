import { AlertTriangle, ShieldOff, TrendingDown, ShieldCheck, Zap } from "lucide-react"

const risks = [
  {
    icon: AlertTriangle,
    title: "Crisis de Reputación",
    description:
      "Un solo contenido viral puede destruir años de construcción de imagen. Sin un protocolo de respuesta inmediata, el daño se vuelve irreversible.",
    accent: "border-t-[#7c2682]", // Púrpura del logo
  },
  {
    icon: ShieldOff,
    title: "Vulnerabilidad Digital",
    description:
      "Cuentas secuestradas y datos filtrados. La mayoría de las agencias ignoran la seguridad hasta que el activo ya ha sido comprometido.",
    accent: "border-t-[#d6246a]", // Rosa del logo
  },
  {
    icon: TrendingDown,
    title: "Erosión de Credibilidad",
    description:
      "Comunicar sin estrategia es tan peligroso como el silencio. Un mensaje mal ejecutado puede terminar con una carrera política o comercial.",
    accent: "border-t-[#f58220]", // Naranja del logo
  },
]

export function AuthoritySection() {
  return (
    <section id="autoridad" className="relative py-24 lg:py-32 bg-[#f8f9fa] text-slate-900">
      <div className="mx-auto max-w-7xl px-6">
        
        {/* Encabezado Estilo Reporte */}
        <div className="flex flex-col md:flex-row items-end justify-between gap-8 mb-20 border-b border-slate-200 pb-12">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-4">
              <Zap className="h-4 w-4 text-[#d6246a] fill-[#d6246a]" />
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-slate-500 font-bold">
                Análisis de Exposición y Riesgo
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-serif font-light leading-tight">
              La comunicación sin <br /> 
              <span className="font-sans font-black uppercase text-slate-950">blindaje tecnológico</span> es un error fatal.
            </h2>
          </div>
          <p className="max-w-xs text-sm text-slate-500 leading-relaxed font-medium italic">
            "La pregunta no es si ocurrirá una crisis, sino si su infraestructura está lista para resistirla."
          </p>
        </div>

        {/* Risk Matrix */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {risks.map((risk, i) => (
            <div
              key={risk.title}
              className={`group relative bg-white p-10 border border-slate-100 border-t-4 ${risk.accent} transition-all hover:shadow-2xl hover:shadow-slate-200/50`}
            >
              <div className="mb-8 flex h-12 w-12 items-center justify-center bg-slate-50 text-slate-900 group-hover:scale-110 transition-transform">
                <risk.icon strokeWidth={1.5} className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold uppercase tracking-tight text-slate-950 mb-4">
                {risk.title}
              </h3>
              <p className="text-sm leading-relaxed text-slate-500 font-light">
                {risk.description}
              </p>
              <div className="mt-6 font-mono text-[9px] text-slate-300 tracking-widest uppercase">
                Protocolo Ref: DW-0{i+1}
              </div>
            </div>
          ))}
        </div>

        {/* Solution Callout: "The Protocol" */}
        <div className="mt-20 relative overflow-hidden bg-slate-950 text-white p-12 md:p-20">
          <div className="relative z-10 flex flex-col md:flex-row items-center gap-12">
            <div className="relative flex h-24 w-24 shrink-0 items-center justify-center border-2 border-[#f58220]">
               <ShieldCheck size={40} className="text-[#f58220]" />
               <div className="absolute -top-2 -right-2 h-4 w-4 bg-[#f58220]" />
            </div>
            
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-3xl font-black uppercase tracking-tighter mb-4">
                Digital Way es la <span className="text-[#f58220]">Excepción</span>
              </h3>
              <p className="text-slate-400 text-lg leading-relaxed max-w-3xl font-light">
                Mientras las agencias comunes gestionan la superficie, nosotros construimos un <strong>Ecosistema Táctico</strong>. Fusionamos el mensaje estratégico con el blindaje de ciberseguridad activo. Si su mensaje no es seguro, su influencia es nula.
              </p>
            </div>
          </div>
          
          {/* Decoración de fondo sutil */}
          <div className="absolute right-0 bottom-0 opacity-5">
             <ShieldCheck size={300} />
          </div>
        </div>
        
      </div>
    </section>
  )
}