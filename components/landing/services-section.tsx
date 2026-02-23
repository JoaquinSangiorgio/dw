"use client"

import { MessageSquare, Video, ShieldCheck, Check, ArrowRight } from "lucide-react"

const services = [
  {
    id: "comunicacion",
    icon: MessageSquare,
    label: "Asesoría Comunicacional",
    title: "Manual de Mensaje Estratégico",
    description:
      "Diseñamos el ADN de tu comunicación. Cada palabra y cada silencio están calculados para construir autoridad y blindar tu reputación ante cualquier escenario político o corporativo.",
    features: [
      "Diagnóstico de posicionamiento actual",
      "Creación de narrativa central y pilares de mensaje",
      "Manual de crisis y protocolos de respuesta",
      "Entrenamiento en vocería y Media Training",
      "Monitoreo de percepción pública en tiempo real",
    ],
    color: "from-[#7c2682] to-[#d6246a]",
  },
  {
    id: "contenido",
    icon: Video,
    label: "Creación de Contenido",
    title: "El Fuerte Fijo + Unidad Táctica Móvil",
    description:
      "Producción audiovisual de alta fidelidad. Operamos desde nuestro estudio profesional o desplegamos nuestra unidad móvil directamente en el terreno para capturar la noticia donde sucede.",
    features: [
      "Estudio de grabación de alta fidelidad (El Fuerte)",
      "Producción de video institucional y cinematográfico",
      "Unidad Táctica Móvil para cobertura en campo",
      "Edición y postproducción de respuesta rápida",
      "Estrategia de contenido de alto impacto",
    ],
    color: "from-[#d6246a] to-[#f58220]",
  },
  {
    id: "seguridad",
    icon: ShieldCheck,
    label: "Escudo Tecnológico",
    title: "Ciberseguridad para tu Imagen Digital",
    description:
      "Auditamos y monitoreamos todos tus activos. Mientras tú comunicas, nosotros blindamos tus cuentas y sitios contra cualquier intento de sabotaje o hackeo.",
    features: [
      "Auditoría completa de seguridad en redes y web",
      "Protección contra hackeos y suplantación de identidad",
      "Hardening de servidores y certificados críticos",
      "Monitoreo 24/7 de vulnerabilidades",
      "Protocolo de recuperación ante incidentes",
    ],
    color: "from-[#f58220] to-[#7c2682]",
  },
]

export function ServicesSection() {
  return (
    <section id="servicios" className="bg-[#0d1117] py-24 text-white">
      <div className="mx-auto max-w-7xl px-6">
        
        {/* Header de la sección */}
        <div className="mb-24 max-w-3xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-[1px] w-12 bg-gradient-to-r from-[#7c2682] to-[#f58220]" />
            <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-slate-400">
              Ecosistema de Soluciones
            </span>
          </div>
          <h2 className="text-5xl font-black uppercase tracking-tighter sm:text-6xl italic">
            Pilares de <br />
            <span className="bg-gradient-to-r from-[#7c2682] via-[#d6246a] to-[#f58220] bg-clip-text text-transparent">
              Blindaje Total.
            </span>
          </h2>
        </div>

        {/* Desglose de Servicios Vertical */}
        <div className="space-y-32">
          {services.map((service, index) => (
            <div 
              key={service.id} 
              className={`flex flex-col gap-16 lg:flex-row ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
            >
              {/* Bloque de Imagen / Visual */}
              <div className="relative flex-1 group">
                <div className={`absolute -inset-4 bg-gradient-to-br ${service.color} opacity-10 blur-2xl transition-opacity group-hover:opacity-20`} />
                <div className="relative aspect-video overflow-hidden border border-white/10 bg-[#161b22] rounded-none">
                   {/* Aquí puedes poner una imagen real. He puesto un placeholder técnico */}
                   <div className="flex h-full w-full items-center justify-center opacity-1000">
                      
                      <img src="https://i.ytimg.com/vi/-VucbhHMCrQ/maxresdefault.jpg" alt="Placeholder" className="w-full h-full object-cover absolute top-0 left-0 opacity-20" />
                   </div>
                   <div className="absolute bottom-6 left-6">
                      
                   </div>
                </div>
              </div>

              {/* Bloque de Texto */}
              <div className="flex flex-1 flex-col justify-center">
                <div className={`mb-6 flex h-14 w-14 items-center justify-center border border-white/10 bg-white/5`}>
                  <service.icon className="h-6 w-6 text-white" />
                </div>
                
                <span className={`mb-2 font-mono text-[10px] font-bold tracking-widest uppercase bg-gradient-to-r ${service.color} bg-clip-text text-transparent`}>
                  {service.label}
                </span>
                
                <h3 className="text-3xl font-black uppercase tracking-tighter mb-6">
                  {service.title}
                </h3>
                
                <p className="text-slate-400 text-lg font-light leading-relaxed mb-10">
                  {service.description}
                </p>

                <ul className="grid grid-cols-1 gap-4 border-t border-white/5 pt-10">
                  {service.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-3 group">
                      <div className="flex h-5 w-5 shrink-0 items-center justify-center border border-white/20 group-hover:border-white transition-colors">
                        <Check className="h-3 w-3 text-white" />
                      </div>
                      <span className="text-sm font-medium text-slate-300 group-hover:text-white transition-colors">
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action Final de Sección */}
        

      </div>
    </section>
  )
}