"use client"

import { useState } from "react"
import { ArrowRight, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function CtaSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  })
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus("sending")

    try {
      // Cambio táctico: Apuntamos a nuestra API interna para ocultar Formspree
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData)
      })

      if (response.ok) {
        setStatus("success")
        setFormData({ name: "", email: "", phone: "", message: "" })
      } else {
        setStatus("error")
      }
    } catch (error) {
      setStatus("error")
    }
  }

  return (
    <section id="contacto" className="relative py-24 lg:py-32 bg-muted">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          
          {/* Contenido Izquierdo */}
          <div className="flex flex-col justify-center">
            <span className="inline-block w-fit rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
              Da el primer paso
            </span>
            <h2 className="mt-6 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Agenda tu consultoría estratégica gratuita
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              En 30 minutos analizaremos tu situación actual, identificaremos
              vulnerabilidades críticas y te presentaremos un plan de acción
              personalizado. Sin compromiso, sin letra pequeña.
            </p>

            <div className="mt-8 flex flex-col gap-4">
              {[
                "Análisis gratuito de tu presencia digital",
                "Identificación de vulnerabilidades críticas",
                "Plan de acción personalizado",
                "Sin compromiso de contratación",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10">
                    <Check className="h-3.5 w-3.5 text-primary" />
                  </div>
                  <span className="text-sm text-foreground">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Formulario (Derecha) */}
          <div className="rounded-2xl border border-border bg-background p-8 shadow-sm lg:p-10">
            {status === "success" ? (
              <div className="flex flex-col items-center justify-center py-12 text-center animate-in fade-in zoom-in duration-500">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/15">
                  <Check className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground">
                  Solicitud recibida
                </h3>
                <p className="mt-2 max-w-sm text-muted-foreground">
                  Nuestro equipo se pondrá en contacto contigo en las próximas
                  24 horas para agendar tu consultoría.
                </p>
              </div>
            ) : (
              <>
                <h3 className="text-xl font-bold text-foreground">
                  Completa el formulario
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Te contactaremos en menos de 24 horas
                </p>
                
                <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
                  <div>
                    <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-foreground">
                      Nombre completo
                    </label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      placeholder="Tu nombre"
                      className="h-11 border-border bg-muted text-foreground"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-foreground">
                      Correo electrónico
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      placeholder="tu@correo.com"
                      className="h-11 border-border bg-muted text-foreground"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-foreground">
                      Teléfono (opcional)
                    </label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+54 9 11 1234 5678"
                      className="h-11 border-border bg-muted text-foreground"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-foreground">
                      Cuéntanos tu situación
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      required
                      rows={4}
                      placeholder="Describe brevemente qué necesitas..."
                      className="w-full rounded-lg border border-border bg-muted px-3 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={status === "sending"}
                    size="lg"
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold shadow-lg shadow-primary/20 transition-all"
                  >
                    {status === "sending" ? "Enviando..." : "Agendar consultoría gratuita"}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>

                  {status === "error" && (
                    <p className="text-destructive text-xs text-center font-medium mt-2">
                      Hubo un error al enviar. Por favor, intenta de nuevo.
                    </p>
                  )}
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}