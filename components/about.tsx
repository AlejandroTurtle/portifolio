import { Code2, Database, Smartphone, Server } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const skills = [
  {
    icon: Code2,
    title: "React Native",
    description: "Aplicativos responsivos, performáticos e integrados a serviços nativos para Android e iOS.",
    color: "text-accent",
  },
  {
    icon: Database,
    title: "APIs e dados",
    description: "Integração com APIs RESTful, fluxos assíncronos e bancos PostgreSQL, MySQL e SQL Server.",
    color: "text-accent",
  },
  {
    icon: Smartphone,
    title: "Produto e interface",
    description: "Transformação de protótipos do Figma em experiências claras, acessíveis e fiéis ao produto.",
    color: "text-accent",
  },
  {
    icon: Server,
    title: "Qualidade e entrega",
    description: "Testes com Jest, Git, Kanban e preparação de aplicativos para Google Play e App Store.",
    color: "text-accent",
  },
]

export function About() {
  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="container mx-auto">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-balance">Sobre mim</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Sou Alejandro, Desenvolvedor Mobile Pleno com experiência profissional em React Native e no ecossistema
            JavaScript/TypeScript. Construo interfaces a partir do Figma, conecto aplicativos a APIs e cuido de estados,
            desempenho e publicação — sempre buscando código limpo e uma experiência simples para quem usa.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill) => (
            <Card
              key={skill.title}
              className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-border/50"
            >
              <CardContent className="p-6 space-y-4">
                <div className={`${skill.color} group-hover:scale-110 transition-transform duration-300`}>
                  <skill.icon className="h-10 w-10" />
                </div>
                <h3 className="text-xl font-semibold">{skill.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{skill.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold mb-8 text-center">Tecnologias</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              "JavaScript",
              "TypeScript",
              "React Native",
              "React",
              "Next.js",
              "Node.js",
              "Express",
              "Redux",
              "PostgreSQL",
              "MySQL",
              "SQL Server",
              "Firebase",
              "React Native Testing Library",
              "Clean Architecture",
              "MVVM",
              "Jest",
              "Figma",
              "Git",
              "Kanban",
            ].map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 bg-card text-card-foreground border border-border rounded-full text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-colors duration-300 cursor-default"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
