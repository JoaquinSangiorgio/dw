"use client"

import { useState, useEffect } from "react"
import { Menu, X, Shield, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const navLinks = [
  
  { label: "Servicios", href: "#servicios" },
  { label: "Sectores", href: "#nichos" },
  { label: "Nosotros", href: "#nosotros" },
  
]

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  // Controlar el scroll para cambiar la transparencia
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        isScrolled 
          ? "border-white/10 bg-[#0d1117]/90 backdrop-blur-md py-3" 
          : "border-transparent bg-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
        
        {/* LOGO AREA */}
        <Link href="/" className="flex items-center gap-3 group">
          <span className="font-black text-xl tracking-tighter text-white uppercase italic">
            Digital<span className="bg-gradient-to-r from-[#d6246a] to-[#f58220] bg-clip-text text-transparent">Way</span>
          </span>
        </Link>

        {/* DESKTOP MENU */}
        <div className="hidden items-center gap-10 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400 transition-colors hover:text-white"
            >
              {link.label}
            </Link>
          ))}
          
          <Button
            asChild
            size="sm"
            className={`rounded-none font-black uppercase tracking-tighter px-6 transition-all duration-300 ${
              isScrolled 
                ? "bg-white text-[#0d1117] hover:bg-[#f58220] hover:text-white shadow-[0_0_15px_rgba(255,255,255,0.05)]" 
                : "bg-white/10 text-white border border-white/20 hover:bg-white hover:text-black"
            }`}
          >
            <a href="#contacto">AGENDÁ AHORA</a>
          </Button>
        </div>

        {/* MOBILE TRIGGER */}
        <button
          className="text-white md:hidden p-2 rounded-lg bg-white/5"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Cerrar menu" : "Abrir menu"}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* MOBILE MENU */}
      {mobileOpen && (
        <div className="absolute top-full left-0 w-full border-t border-white/5 bg-[#0d1117] md:hidden animate-in fade-in slide-in-from-top-4">
          <div className="flex flex-col gap-2 px-6 py-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="group flex items-center justify-between rounded-none border-b border-white/5 py-4 text-xs font-bold uppercase tracking-widest text-slate-400 hover:text-white"
              >
                {link.label}
                <ArrowRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
              </Link>
            ))}
            <Button
              asChild
              className="mt-6 h-14 rounded-none bg-gradient-to-r from-[#7c2682] to-[#f58220] text-white font-black uppercase tracking-tighter"
            >
              <a href="#contacto" onClick={() => setMobileOpen(false)}>
                Agendar Consultoría
              </a>
            </Button>
          </div>
        </div>
      )}
    </nav>
  )
}