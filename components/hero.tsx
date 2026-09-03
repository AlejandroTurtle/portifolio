'use client';

import { Button } from '@/components/ui/button';
import { ArrowRight, Download, MapPin } from 'lucide-react';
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
                Desenvolvedor Mobile Pleno
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
                Transformo ideias e protótipos em aplicativos rápidos, intuitivos e prontos para crescer, com{' '}
                <span className="text-accent font-semibold">React Native</span>,{' '}
                <span className="text-accent font-semibold">TypeScript</span> e integração com APIs.
              </p>
              <p className="flex items-center gap-2 text-sm text-muted-foreground"><MapPin className="h-4 w-4 text-primary" />Belo Horizonte, MG</p>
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
                  href="/curriculo/Alejandro-Gomes-Coutinho-Curriculo-2026.pdf"
                  download
                >
                  <Download className="mr-2 h-5 w-5" />
                  Baixar Currículo
                </a>
              </Button>
            </div>

            <div className="grid grid-cols-3 divide-x divide-border border-y border-border/70 py-5">
              <div className="px-3 first:pl-0 sm:px-6">
                <div className="text-xl font-bold text-primary sm:text-2xl">Pleno</div>
                <div className="mt-1 text-xs leading-snug text-muted-foreground sm:text-sm">Nível profissional</div>
              </div>
              <div className="px-3 sm:px-6">
                <div className="text-xl font-bold text-accent sm:text-2xl">Desde 2023</div>
                <div className="mt-1 text-xs leading-snug text-muted-foreground sm:text-sm">Desenvolvimento mobile</div>
              </div>
              <div className="px-3 pr-0 sm:px-6">
                <div className="text-xl font-bold text-accent sm:text-2xl">iOS e Android</div>
                <div className="mt-1 text-xs leading-snug text-muted-foreground sm:text-sm">Apps publicados</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative mx-auto aspect-[3/4] w-full max-w-md overflow-hidden rounded-2xl border border-primary/20 bg-muted/30 shadow-2xl">
              <Image
                src="/images/perfil.jpg"
                alt="Alejandro Gomes"
                fill
                className="object-contain object-top"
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
