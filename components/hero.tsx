'use client';

import { Button } from '@/components/ui/button';
import { ArrowRight, Download } from 'lucide-react';
import Image from 'next/image';

export function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-16"
    >
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight text-balance">
                Alejandro Gomes
              </h1>
              <p className="text-xl sm:text-2xl text-muted-foreground">
                Full Stack Developer
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
                Desenvolvedor com experiência em{' '}
                <span className="text-accent font-semibold">Node.js</span> e{' '}
                <span className="text-accent font-semibold">React Native</span>.
                Criando APIs robustas e aplicações modernas. Atualmente
                estudando <span className="text-primary font-semibold">C#</span>{' '}
                e <span className="text-primary font-semibold">Kotlin</span>.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button size="lg" asChild>
                <a href="#projects">
                  Ver Projetos
                  <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a
                  href="/curriculo/Alejandro-Gomes-Coutinho-Curriculo-2025.pdf"
                  download
                >
                  <Download className="mr-2 h-5 w-5" />
                  Baixar Currículo
                </a>
              </Button>
            </div>

            <div className="flex gap-8 pt-4">
              <div>
                <div className="text-3xl font-bold text-primary">10+</div>
                <div className="text-sm text-muted-foreground">Projetos</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-accent">3+</div>
                <div className="text-sm text-muted-foreground">
                  Anos de experiência
                </div>
              </div>
              <div>
                <div className="text-3xl font-bold text-accent">1</div>
                <div className="text-sm text-muted-foreground">
                  App publicado
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative w-full max-w-lg mx-auto aspect-square rounded-2xl overflow-hidden border-4 border-primary/20 shadow-2xl">
              <Image
                src="/images/perfil.jpg"
                alt="Alejandro Gomes"
                fill
                className="object-cover"
                priority
              />
            </div>
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-primary/20 blur-3xl rounded-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
