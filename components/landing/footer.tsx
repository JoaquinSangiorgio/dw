"use client"
import { Shield, ArrowUp, Globe, Mail, Instagram } from "lucide-react"

const footerLinks = {
  Servicios: [
    { label: "Asesoría Comunicacional", href: "#servicios" },
    { label: "El Fuerte (Contenido)", href: "#servicios" },
    { label: "Escudo Tecnológico", href: "#servicios" },
    { label: "Apps de Fidelización", href: "#nichos" },
  ],
  Sectores: [
    { label: "Política & Gestión", href: "#nichos" },
    { label: "Instituciones", href: "#nichos" },
    { label: "Empresas", href: "#nichos" },
    { label: "Profesionales", href: "#nichos" },
  ],
  Agencia: [
    { label: "Nosotros", href: "/nosotros" },
    { label: "Protocolo de Contacto", href: "#contacto" },
    { label: "Auditoría Gratuita", href: "#contacto" },
  ],
}

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="bg-[#f8f9fa] border-t border-slate-200 pt-24 pb-12 text-slate-900">
      <div className="mx-auto max-w-7xl px-6">
        
        {/* --- BLOQUE SUPERIOR: BRANDING & MANTRA --- */}
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 mb-24">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-8">
              <span className="font-black text-2xl tracking-[ -0.05em] uppercase italic">
                Digital<span className="bg-gradient-to-r from-[#7c2682] via-[#d6246a] to-[#f58220] bg-clip-text text-transparent">Way</span>
              </span>
            </div>
            <h3 className="text-2xl font-serif italic text-slate-400 leading-relaxed max-w-sm">
              "La reputación es un activo sistémico; nuestra misión es volverla <span className="text-slate-900 font-sans font-black uppercase not-italic tracking-tighter">invulnerable</span>."
            </h3>
            
            <div className="mt-10 flex gap-4">
               <a href="#" className="h-10 w-10 flex items-center justify-center border border-slate-200 hover:border-[#d6246a] hover:text-[#d6246a] transition-all">
                  <Instagram size={18} strokeWidth={1.5} />
               </a>
               <a href="#" className="h-10 w-10 flex items-center justify-center border border-slate-200 hover:border-[#d6246a] hover:text-[#d6246a] transition-all">
                  <Mail size={18} strokeWidth={1.5} />
               </a>
            </div>
          </div>

          {/* --- LINKS DINÁMICOS --- */}
          <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-12">
            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title}>
                <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 mb-8">
                  {title}
                </h4>
                <ul className="flex flex-col gap-4">
                  {links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-xs font-bold uppercase tracking-widest text-slate-600 transition-all hover:text-[#7c2682] hover:translate-x-1 inline-block"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* --- BLOQUE DE CIERRE: DATA TÉCNICA --- */}
        <div className="pt-12 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-8">
          
          <div className="flex items-center gap-8 font-mono text-[9px] uppercase tracking-[0.2em] text-slate-400">
            <div className="flex items-center gap-2">
               <Globe size={12} />
               <span>LatAm HQ / Global Protection</span>
            </div>
            <div className="hidden sm:flex items-center gap-2">
               <div className="h-1 w-1 rounded-full bg-green-500 animate-pulse" />
               <span>Encryption Active</span>
            </div>
          </div>

          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
            © {new Date().getFullYear()} Digital Way Protocol.
          </p>

          <button 
            onClick={scrollToTop}
            className="group flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.3em] text-slate-900 hover:text-[#f58220] transition-colors"
          >
            Volver al inicio <ArrowUp size={14} className="group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>

        {/* --- BARRA FINAL DEGRADADA --- */}
        <div className="mt-12 h-1 w-full bg-gradient-to-r from-[#7c2682] via-[#d6246a] to-[#f58220] opacity-30" />
      </div>
    </footer>
  )
}