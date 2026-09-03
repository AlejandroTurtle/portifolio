import Image from "next/image"
import { ExternalLink, Github, ShieldCheck, Smartphone, Users, WalletCards } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ProjectCard } from "@/components/project-card"

const projects = [
  { title: "WatchPal", eyebrow: "Aplicativo mobile", description: "App para acompanhar séries e filmes, organizar favoritos e visualizar estatísticas de episódios, horas assistidas e títulos concluídos.", image: "/images/WatchPal.jpeg", imageMode: "phone" as const, tags: ["React Native", "TypeScript", "Prisma", "Node.js"], github: "https://github.com/AlejandroTurtle/WatchPalApi", demo: "https://www.mediafire.com/folder/b5n8nuhyzys7b/Apps" },
  { title: "BeNext", eyebrow: "Plataforma web", description: "Sistema para barbearias que agiliza o atendimento sem filas, com agendamentos e notificações automatizadas via WhatsApp e WebSocket.", image: "/images/projetoapontamento.png", tags: ["React", "Node.js", "Express", "Prisma"], demo: "https://benext.apps.tec.br/login/" },
  { title: "Loja Ale Informática", eyebrow: "Aplicativo publicado", description: "Catálogo mobile com carrinho, cálculo do pedido e envio automático dos itens selecionados para atendimento via WhatsApp.", image: "/images/projetoloja.jpg", imageMode: "phone" as const, tags: ["React Native", "TypeScript", "PostgreSQL", "Express"], github: "https://github.com/AlejandroTurtle/App-Ale-Informatica", playStore: "https://play.google.com/store/apps/details?id=com.aleinformatica&pcampaignid=web_share" },
  { title: "Sistema de Apontamentos", eyebrow: "Full stack", description: "Sistema para registrar as atividades realizadas ao longo do dia, organizar horas e manter os apontamentos salvos em banco de dados.", image: "/images/projetoapontamento.png", tags: ["React", "TypeScript", "Express", "MySQL"], github: "https://github.com/AlejandroTurtle/API-Apontamento" },
  { title: "Manual de Padrinhos", eyebrow: "Experiência web", description: "Experiência digital responsiva para apresentar aos padrinhos informações, cronograma e orientações importantes do casamento.", image: "/images/padrinhos.png", tags: ["React", "Next.js", "Design responsivo"], github: "https://github.com/AlejandroTurtle/meu-manual-de-padrinhos", demo: "https://meu-manual-de-padrinhos.vercel.app/" },
  { title: "APIs e estudos backend", eyebrow: "Backend", description: "Coleção de APIs REST para loja, delivery e biblioteca, explorando organização em camadas, CRUD, persistência e boas práticas.", image: "/images/apidelivery.png", tags: ["C#", ".NET", "Node.js", "SQL Server"], github: "https://github.com/AlejandroTurtle?tab=repositories" },
]

const conduoHighlights = [
  { icon: Users, title: "Dois perfis", text: "Jornadas completas para alunos e instrutores, com cadastro, aprovação e perfis detalhados." },
  { icon: Smartphone, title: "Agenda em tempo real", text: "Busca de instrutores, disponibilidade, agendamento de aulas e acompanhamento do progresso." },
  { icon: WalletCards, title: "Pagamentos", text: "Fluxo de cobrança, comprovante, histórico e visão de faturamento para o instrutor." },
  { icon: ShieldCheck, title: "Confiança", text: "Validação de documentos, avaliações, notificações e informações essenciais para cada aula." },
]

export function Projects() {
  return (
    <section id="projects" className="overflow-hidden bg-muted/30 px-4 py-24 sm:px-6 lg:px-8">
      <div className="container mx-auto">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-primary">Portfólio</p>
          <h2 className="mb-6 text-4xl font-bold text-balance sm:text-5xl">Projetos que unem produto e tecnologia</h2>
          <p className="text-lg leading-relaxed text-muted-foreground">Aplicativos e plataformas construídos de ponta a ponta, da interface à integração com serviços e dados.</p>
        </div>
        <article className="relative mb-16 overflow-hidden rounded-[2rem] border border-primary/20 bg-card p-6 shadow-2xl shadow-primary/5 sm:p-10 lg:p-14">
          <div className="absolute -right-32 -top-32 h-80 w-80 rounded-full bg-primary/15 blur-3xl" />
          <div className="relative grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <span className="inline-flex rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-sm font-semibold text-primary">Case em destaque · Aplicativo mobile</span>
              <h3 className="mt-5 text-4xl font-bold sm:text-5xl">Conduo</h3>
              <p className="mt-5 text-lg leading-relaxed text-muted-foreground">Plataforma que conecta alunos a instrutores de direção, centralizando descoberta, agenda, pagamentos e acompanhamento das aulas em uma experiência mobile segura.</p>
              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                {conduoHighlights.map(({ icon: Icon, title, text }) => <div key={title} className="rounded-xl border border-border/60 bg-background/50 p-4"><Icon className="mb-3 h-5 w-5 text-primary" /><h4 className="font-semibold">{title}</h4><p className="mt-1 text-sm leading-relaxed text-muted-foreground">{text}</p></div>)}
              </div>
              <div className="mt-7 flex flex-wrap gap-2">{["React Native", "TypeScript", "Experiência mobile", "Integração de APIs"].map(tag => <span key={tag} className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">{tag}</span>)}</div>
            </div>
            <div className="relative mx-auto h-[560px] w-full max-w-[620px]" aria-label="Telas do aplicativo Conduo">
              {[{src:"/images/Conduo15.jpeg", cls:"left-1/2 top-0 z-20 -translate-x-1/2"},{src:"/images/Conduo11.jpeg", cls:"left-0 top-24 z-10 -rotate-6"},{src:"/images/Conduo8.jpeg", cls:"right-0 top-24 z-10 rotate-6"}].map(phone => <div key={phone.src} className={`absolute w-[42%] max-w-[230px] rounded-[2.1rem] border-[7px] border-zinc-900 bg-zinc-900 p-1 shadow-2xl ${phone.cls}`}><div className="absolute left-1/2 top-1.5 z-10 h-4 w-16 -translate-x-1/2 rounded-full bg-zinc-900" /><div className="relative aspect-[9/20] overflow-hidden rounded-[1.55rem]"><Image src={phone.src} alt="Tela do Conduo" fill className="object-cover" sizes="230px" /></div></div>)}
            </div>
          </div>
        </article>
        <div className="mb-8 flex items-end justify-between gap-6"><div><h3 className="text-2xl font-bold">Outros projetos</h3><p className="mt-2 text-muted-foreground">Uma seleção de produtos mobile, web e backend.</p></div><Button variant="outline" asChild className="hidden sm:inline-flex"><a href="https://github.com/AlejandroTurtle?tab=repositories" target="_blank" rel="noreferrer"><Github className="mr-2 h-4 w-4" />Todos no GitHub<ExternalLink className="ml-2 h-4 w-4" /></a></Button></div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{projects.map(project => <ProjectCard key={project.title} {...project} />)}</div>
      </div>
    </section>
  )
}
