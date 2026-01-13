import { Code2, Database, Smartphone, Server } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const skills = [
  {
    icon: Code2,
    title: "Backend Development",
    description: "Especialista em C# (.NET), Node.js e criação de APIs RESTful robustas e escaláveis.",
    color: "text-accent",
  },
  {
    icon: Database,
    title: "Banco de Dados",
    description: "Experiência com SQL Server, PostgreSQL, MySQL e MongoDB para soluções de persistência.",
    color: "text-accent",
  },
  {
    icon: Smartphone,
    title: "Mobile Development",
    description: "Desenvolvimento de aplicativos mobile com React Native e publicação na Play Store.",
    color: "text-accent",
  },
  {
    icon: Server,
    title: "Arquitetura",
    description: "Implementação de padrões MVC, CRUD, APIs e arquitetura de microsserviços.",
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
            Desenvolvedor Full Stack apaixonado por criar soluções elegantes para problemas complexos. Especializado em
            desenvolvimento backend com C# e Node.js, com experiência em criar APIs robustas, sistemas de gerenciamento
            e aplicações mobile.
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
              "C#",
              ".NET",
              "Node.js",
              "React Native",
              "SQL Server",
              "PostgreSQL",
              "MongoDB",
              "REST API",
              "Git",
              "Docker",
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
