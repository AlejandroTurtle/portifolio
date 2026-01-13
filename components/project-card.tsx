import Image from 'next/image';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ExternalLink, Github, Play } from 'lucide-react';

interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  tags: string[];
  github?: string;
  playStore?: string;
  demo?: string;
}

export function ProjectCard({
  title,
  description,
  image,
  tags,
  github,
  playStore,
  demo,
}: ProjectCardProps) {
  return (
    <Card className="group overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-border/50">
      <div className="relative h-48 w-full overflow-hidden bg-muted">
        <Image
          src={image || '/placeholder.svg'}
          alt={title}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      <CardContent className="p-6 space-y-4">
        <h3 className="text-xl font-bold group-hover:text-primary transition-colors">
          {title}
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
          {description}
        </p>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
      </CardContent>

      <CardFooter className="p-6 pt-0 flex gap-2">
        {github && (
          <Button
            variant="outline"
            size="sm"
            asChild
            className="flex-1 bg-transparent"
          >
            <a href={github} target="_blank" rel="noopener noreferrer">
              <Github className="mr-2 h-4 w-4" />
              GitHub
            </a>
          </Button>
        )}
        {playStore && (
          <Button variant="default" size="sm" asChild className="flex-1">
            <a href={playStore} target="_blank" rel="noopener noreferrer">
              <Play className="mr-2 h-4 w-4" />
              Play Store
            </a>
          </Button>
        )}
        {demo && (
          <Button variant="secondary" size="sm" asChild className="flex-1">
            <a href={demo} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="mr-2 h-4 w-4" />
              Demo
            </a>
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
