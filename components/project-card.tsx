import Image from "next/image"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github, Play } from "lucide-react"

interface ProjectCardProps { title: string; eyebrow?: string; description: string; image: string; imageMode?: "cover" | "phone"; tags: string[]; github?: string; playStore?: string; demo?: string }

export function ProjectCard({ title, eyebrow, description, image, imageMode = "cover", tags, github, playStore, demo }: ProjectCardProps) {
  return <Card className="group flex h-full flex-col overflow-hidden border-border/60 bg-card transition duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-2xl">
    <div className={`relative h-64 overflow-hidden ${imageMode === "phone" ? "bg-gradient-to-br from-primary/15 via-background to-accent/10" : "bg-muted"}`}>
      {imageMode === "phone" ? <div className="absolute left-1/2 top-7 w-28 -translate-x-1/2 rounded-[1.35rem] border-[5px] border-zinc-900 bg-zinc-900 p-0.5 shadow-xl transition duration-500 group-hover:-translate-y-2 group-hover:scale-105"><div className="relative aspect-[9/20] overflow-hidden rounded-[1rem]"><Image src={image} alt={`Tela do projeto ${title}`} fill className="object-cover" sizes="112px" /></div></div> : <Image src={image} alt={`Prévia do projeto ${title}`} fill className="object-cover object-top transition duration-500 group-hover:scale-105" sizes="(max-width: 768px) 100vw, 33vw" />}
    </div>
    <CardContent className="flex-1 p-6">{eyebrow && <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">{eyebrow}</p>}<h3 className="text-xl font-bold">{title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{description}</p><div className="mt-5 flex flex-wrap gap-2">{tags.map(tag => <span key={tag} className="rounded-full border border-border bg-muted/60 px-2.5 py-1 text-xs font-medium">{tag}</span>)}</div></CardContent>
    <CardFooter className="flex flex-wrap gap-2 p-6 pt-0">{github && <Button variant="outline" size="sm" asChild><a href={github} target="_blank" rel="noreferrer"><Github className="mr-2 h-4 w-4" />Código</a></Button>}{playStore && <Button size="sm" asChild><a href={playStore} target="_blank" rel="noreferrer"><Play className="mr-2 h-4 w-4" />Play Store</a></Button>}{demo && <Button variant="secondary" size="sm" asChild><a href={demo} target="_blank" rel="noreferrer"><ExternalLink className="mr-2 h-4 w-4" />Ver projeto</a></Button>}</CardFooter>
  </Card>
}
