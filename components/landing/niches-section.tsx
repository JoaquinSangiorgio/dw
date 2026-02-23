import {
  Landmark,
  Briefcase,
  Building2,
  ShoppingBag,
  ArrowUpRight,
  Quote,
  Star,
} from "lucide-react"

const niches = [
  {
    id: "politico",
    icon: Landmark,
    title: "Gestión Pública",
    desc: "Ordenamos su campaña y traducimos la gestión territorial en activos de comunicación estratégica.",
    tag: "PROYECTO CRÍTICO",
    size: "lg",
  },
  {
    id: "profesionales",
    icon: Briefcase,
    title: "Profesionales",
    desc: "Convertimos su conocimiento experto en una marca personal que impone autoridad.",
    tag: "MARCA PERSONAL",
    size: "sm",
  },
  {
    id: "instituciones",
    icon: Building2,
    title: "Instituciones",
    desc: "Optimizamos el flujo comunicacional y organizamos la narrativa institucional.",
    tag: "FLUJO OPERATIVO",
    size: "sm",
  },
  {
    id: "comercial",
    icon: ShoppingBag,
    title: "Sector Comercial",
    desc: "Modernización de ventas mediante apps propias de fidelización y soluciones tech.",
    tag: "TECH & SALES",
    size: "md",
  },
]

const testimonials = [
  {
    text: "Digital Way logró que mi trabajo territorial se viera con una calidad que la gente realmente valoró en las urnas.",
    author: "Candidato Distrital",
    role: "Sector Político",
  },
  {
    text: "La app de fidelización cambió la dinámica de mi restaurante. Mis clientes vuelven por los beneficios exclusivos.",
    author: "Dueño de Franquicia",
    role: "Sector Comercial",
  },
  {
    text: "Ordenaron nuestra comunicación institucional y ahora todo el equipo fluye bajo un mismo mensaje.",
    author: "Director de Organismo",
    role: "Gestión Pública",
  },
]

export function NichesSection() {
  return (
    <section
      id="nichos"
      className="bg-[#0f0f14] text-white py-32 px-6 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <div className="mb-24 max-w-4xl">
          <div className="flex items-center gap-4 mb-6">
            <div className="h-[1px] w-12 bg-[#7c2682]" />
            <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-slate-400">
              Especialización
            </span>
          </div>

          <h2 className="text-6xl md:text-8xl font-serif font-light leading-[0.95] tracking-tight">
            Soluciones para <br />
            <span className="font-black uppercase italic tracking-tighter">
              Líderes reales.
            </span>
          </h2>
        </div>

        {/* BENTO GRID PREMIUM */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 auto-rows-[320px] mb-32">
          {niches.map((niche) => (
            <div
              key={niche.id}
              className={`group relative border border-white/5 bg-white/5 backdrop-blur-md p-10 flex flex-col justify-between transition-all duration-500 hover:border-white/20 hover:bg-white/10 ${
                niche.size === "lg"
                  ? "md:col-span-2 md:row-span-2"
                  : niche.size === "md"
                  ? "md:col-span-2"
                  : ""
              }`}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#7c2682]/10 via-transparent to-[#f58220]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative z-10">
                <div className="flex justify-between items-start mb-12">
                  <div className="h-14 w-14 flex items-center justify-center border border-white/10 bg-white/5">
                    <niche.icon className="h-6 w-6 text-white" strokeWidth={1.2} />
                  </div>

                  <span className="font-mono text-[9px] tracking-widest uppercase text-white/30">
                    {niche.tag}
                  </span>
                </div>

                <h3
                  className={`${
                    niche.size === "lg" ? "text-5xl" : "text-2xl"
                  } font-black uppercase tracking-tight leading-none mb-6`}
                >
                  {niche.title}
                </h3>

                <p
                  className={`text-white/60 leading-relaxed ${
                    niche.size === "lg" ? "max-w-md text-xl" : "text-sm"
                  }`}
                >
                  {niche.desc}
                </p>
              </div>

              
            </div>
          ))}
        </div>

        {/* TESTIMONIOS REDISEÑADOS */}
        <div className="border-t border-white/10 pt-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            <div className="lg:col-span-4">
              <h3 className="text-4xl font-black uppercase tracking-tight mb-6">
                Resultados <br />
                <span className="text-[#f58220]">Comprobables.</span>
              </h3>

              <p className="text-white/60 leading-relaxed">
                No trabajamos con promesas. Trabajamos con posicionamiento,
                percepción y blindaje estratégico.
              </p>
            </div>

            <div className="lg:col-span-8 space-y-16">
              {testimonials.map((t, i) => (
                <div key={i} className="border-b border-white/5 pb-12">
                  <div className="flex gap-1 mb-6">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={12}
                        className="fill-[#f58220] text-[#f58220]"
                      />
                    ))}
                  </div>

                  <p className="text-2xl font-serif italic leading-relaxed mb-8 text-white/80">
                    "{t.text}"
                  </p>

                  <div className="flex items-center gap-4">
                    <div className="h-[1px] w-12 bg-white/20" />
                    <div>
                      <p className="text-xs font-black uppercase tracking-widest">
                        {t.author}
                      </p>
                      <p className="text-[10px] uppercase tracking-widest text-white/40">
                        {t.role}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}