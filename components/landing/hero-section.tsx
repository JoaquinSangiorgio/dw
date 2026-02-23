import { ArrowRight, ShieldCheck, Radio, Eye, Lock } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0d1117] text-white">
      
      {/* --- PATRÓN DE FONDO ESTILO GITHUB --- */}
      <div 
        className="absolute inset-0 opacity-20 pointer-events-none" 
        style={{ 
          backgroundImage: `radial-gradient(circle at 2px 2px, #28415e 1px, transparent 0)`,
          backgroundSize: '50px 40px' 
        }} 
      />
      
      {/* Círculos decorativos del fondo de GitHub */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-white/5 rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[1200px] border border-white/5 rounded-full" />
        
        {/* Luces de acento con tus colores */}
        <div className="absolute -top-40 -right-40 h-[600px] w-[600px] rounded-full bg-[#7c2682]/10 blur-[120px]" />
        <div className="absolute top-1/3 -left-20 h-[500px] w-[500px] rounded-full bg-[#f58220]/10 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-32 text-center">
        
        {/* Badge Táctico */}
        <div className="mb-10 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 backdrop-blur-md">
          <div className="flex -space-x-2">
            <div className="h-2 w-2 rounded-full bg-[#7c2682]" />
            <div className="h-2 w-2 rounded-full bg-[#d6246a]" />
            <div className="h-2 w-2 rounded-full bg-[#f58220]" />
          </div>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
            Secure Infrastructure for Leaders
          </span>
        </div>

        <h1 className="text-balance text-5xl font-black leading-[1.1] tracking-tighter sm:text-7xl lg:text-8xl">
          Proteja su imagen. <br />
          <span className="bg-gradient-to-r from-[#7c2682] via-[#d6246a] to-[#f58220] bg-clip-text text-transparent italic">
            Nosotros la blindamos.
          </span>
        </h1>

        <p className="mx-auto mt-8 max-w-2xl text-lg font-light leading-relaxed text-slate-400 md:text-xl">
          El ecosistema táctico que fusiona narrativa estratégica, <span className="text-white">producción de alta fidelidad</span> y ciberseguridad integrada para figuras públicas e instituciones.
        </p>

        <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button
            size="lg"
            className="h-14 bg-white text-[#0d1117] hover:bg-slate-200 rounded-xl px-10 font-bold text-base transition-all group shadow-[0_0_20px_rgba(255,255,255,0.1)]"
          >
            Solicitar Auditoría
            <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Button>
          
        </div>

        {/* --- TARJETAS INFERIORES (Estilo GitHub Cards) --- */}
        <div className="mx-auto mt-24 grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-3">
          {[
            {
              icon: ShieldCheck,
              label: "Escudo Tecnológico",
              description: "Ciberseguridad activa contra ataques de reputación.",
              color: "text-[#7c2682]"
            },
            {
              icon: Radio,
              label: "El Fuerte Fijo",
              description: "Producción audiovisual de alto calibre.",
              color: "text-[#d6246a]"
            },
            {
              icon: Eye,
              label: "Unidad Móvil",
              description: "Despliegue táctico in-situ donde sea necesario.",
              color: "text-[#f58220]"
            },
          ].map((item, i) => (
            <div
              key={i}
              className="flex flex-col items-start text-left gap-4 rounded-2xl border border-white/5 bg-[#161b22]/50 p-6 backdrop-blur-sm transition-all hover:border-white/20 hover:bg-[#161b22]"
            >
              <div className={`flex h-10 w-10 items-center justify-center rounded-lg bg-white/5 border border-white/10 ${item.color}`}>
                <item.icon size={20} strokeWidth={2.5} />
              </div>
              <div>
                <p className="text-sm font-bold text-white mb-1 uppercase tracking-tight">{item.label}</p>
                <p className="text-xs text-slate-500 leading-relaxed font-medium">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}