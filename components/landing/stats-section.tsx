const stats = [
  { value: "500+", label: "Auditorias realizadas" },
  { value: "99.8%", label: "Uptime de seguridad" },
  { value: "150+", label: "Clientes protegidos" },
  { value: "24/7", label: "Monitoreo activo" },
]

export function StatsSection() {
  return (
    <section className="relative border-y border-border bg-secondary py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl font-bold text-primary lg:text-4xl">
                {stat.value}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
