"use client"

import { useState } from "react"
import { FileCheck, ArrowRight, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const checklistItems = [
  "Diagnostico de seguridad de tu sitio web",
  "Analisis de vulnerabilidades en redes sociales",
  "Checklist de proteccion de datos sensibles",
  "Guia de respuesta ante crisis digital",
  "Evaluacion de imagen publica actual",
]

export function LeadMagnetSection() {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubmitted(true)
    }
  }

  return (
    <section id="lead-magnet" className="relative py-24 lg:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-6">
        <div className="overflow-hidden rounded-2xl border border-primary/20 bg-secondary shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Left: content */}
            <div className="p-8 lg:p-12">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
                <FileCheck className="h-7 w-7 text-primary" />
              </div>
              <span className="inline-block rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-accent">
                Recurso gratuito
              </span>
              <h2 className="mt-4 text-2xl font-bold text-foreground sm:text-3xl">
                Checklist de Seguridad Digital 2026
              </h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Descarga nuestra guia gratuita con los 15 puntos criticos que
                debes auditar hoy para proteger tu reputacion digital. El mismo
                framework que usamos con nuestros clientes.
              </p>

              <ul className="mt-8 flex flex-col gap-3">
                {checklistItems.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/15">
                      <Check className="h-3 w-3 text-primary" />
                    </div>
                    <span className="text-sm text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: form */}
            <div className="flex items-center border-t border-border bg-background p-8 lg:border-l lg:border-t-0 lg:p-12">
              {submitted ? (
                <div className="w-full text-center">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/15">
                    <Check className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground">
                    Revisa tu bandeja de entrada
                  </h3>
                  <p className="mt-2 text-muted-foreground">
                    Te hemos enviado el checklist a tu correo. Revisa tambien tu
                    carpeta de spam.
                  </p>
                </div>
              ) : (
                <div className="w-full">
                  <h3 className="text-xl font-bold text-foreground">
                    Descarga gratis ahora
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Ingresa tu correo electronico y recibe el checklist al
                    instante. Sin spam, sin compromiso.
                  </p>
                  <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
                    <Input
                      type="email"
                      placeholder="tu@correo.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="h-12 border-border bg-muted text-foreground placeholder:text-muted-foreground"
                    />
                    <Button
                      type="submit"
                      size="lg"
                      className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold shadow-lg shadow-primary/20"
                    >
                      Descargar checklist gratis
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                    <p className="text-center text-xs text-muted-foreground">
                      Protegemos tu informacion. Lee nuestra politica de
                      privacidad.
                    </p>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
