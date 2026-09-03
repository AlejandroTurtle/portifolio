import { BriefcaseBusiness, CheckCircle2 } from "lucide-react"

const experiences = [
  {
    role: "Desenvolvedor Mobile Pleno",
    company: "Grupo Hinova",
    period: "Jun 2025 — atual",
    highlights: [
      "Desenvolvimento do aplicativo VISTO em React Native e da versão web em Next.js/React, com interfaces responsivas para smartphones e tablets.",
      "Integração com APIs REST, gerenciamento global com Redux e testes com Jest e React Native Testing Library.",
      "Notificações com Firebase Cloud Messaging, otimização de performance e aplicação de Clean Architecture e MVVM.",
    ],
  },
  {
    role: "Desenvolvedor Mobile",
    company: "JR Mendonça",
    period: "Nov 2024 — Jun 2025",
    highlights: [
      "Criação de aplicativos modernos em React Native e integração segura com APIs RESTful e sistemas externos.",
      "Prototipação no Figma, uso de Firebase e desenvolvimento de notificações e serviços mobile.",
      "Preparação, publicação e atualização de aplicativos na Google Play e App Store, do requisito à entrega.",
    ],
  },
]

export function Experience() {
  return (
    <section id="experience" className="px-4 py-24 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-5xl">
        <div className="mb-14 max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-primary">Trajetória</p>
          <h2 className="text-4xl font-bold sm:text-5xl">Experiência profissional</h2>
        </div>
        <div className="relative space-y-6 before:absolute before:bottom-8 before:left-6 before:top-8 before:w-px before:bg-border sm:before:left-[13.5rem]">
          {experiences.map((item) => (
            <article key={item.company} className="relative grid gap-5 rounded-2xl border border-border/60 bg-card p-6 shadow-sm sm:grid-cols-[11rem_1fr] sm:gap-10 sm:p-8">
              <div>
                <p className="text-sm font-semibold text-primary">{item.period}</p>
                <p className="mt-2 text-sm text-muted-foreground">{item.company}</p>
              </div>
              <div>
                <div className="mb-4 flex items-center gap-3"><BriefcaseBusiness className="h-5 w-5 text-accent" /><h3 className="text-xl font-bold">{item.role}</h3></div>
                <ul className="space-y-3">
                  {item.highlights.map((highlight) => <li key={highlight} className="flex gap-3 text-muted-foreground"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" /><span>{highlight}</span></li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
