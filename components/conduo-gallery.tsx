"use client"

import { useState } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight, Images } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"

const screens = [
  "/images/Conduo15.jpeg", "/images/Conduo11.jpeg", "/images/Conduo8.jpeg",
  "/images/Conduo2.jpeg", "/images/Conduo3.jpeg", "/images/Conduo4.jpeg",
  "/images/Conduo5.jpeg", "/images/Conduo6.jpeg", "/images/Conduo7.jpeg",
  "/images/Conduo9.jpeg", "/images/Conduo10.jpeg", "/images/Conduo12.jpeg",
  "/images/Conduo13.jpeg", "/images/Conduo14.jpeg", "/images/Conduo.jpeg",
]

export function ConduoGallery() {
  const [selected, setSelected] = useState<number | null>(null)
  const move = (direction: number) => setSelected(current => current === null ? 0 : (current + direction + screens.length) % screens.length)

  return <div className="min-w-0">
    <div className="mb-4 flex items-center justify-between gap-4">
      <div><p className="font-semibold">Explore o aplicativo</p><p className="text-sm text-muted-foreground">Clique em uma tela para ampliar</p></div>
      <span className="flex items-center gap-2 text-sm text-muted-foreground"><Images className="h-4 w-4" />15 telas</span>
    </div>
    <div className="flex snap-x gap-5 overflow-x-auto px-2 pb-5 pt-2 [scrollbar-width:thin]">
      {screens.map((src, index) => <button key={src} type="button" onClick={() => setSelected(index)} className="group/phone relative w-40 shrink-0 snap-center rounded-[1.8rem] border-[6px] border-zinc-900 bg-zinc-900 p-0.5 shadow-xl transition hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4">
        <span className="absolute left-1/2 top-1.5 z-10 h-3.5 w-14 -translate-x-1/2 rounded-full bg-zinc-900" />
        <span className="relative block aspect-[9/20] overflow-hidden rounded-[1.35rem]"><Image src={src} alt={`Tela ${index + 1} do aplicativo Conduo`} fill className="object-cover" sizes="160px" /></span>
      </button>)}
    </div>

    <Dialog open={selected !== null} onOpenChange={open => !open && setSelected(null)}>
      <DialogContent className="max-h-[94vh] max-w-md border-none bg-transparent p-0 shadow-none">
        <DialogTitle className="sr-only">Galeria de telas do Conduo</DialogTitle>
        <DialogDescription className="sr-only">Visualização ampliada das telas do aplicativo</DialogDescription>
        {selected !== null && <div className="relative mx-auto w-[min(78vw,360px)] rounded-[2.6rem] border-[9px] border-zinc-900 bg-zinc-900 p-1 shadow-2xl">
          <div className="absolute left-1/2 top-2 z-10 h-5 w-20 -translate-x-1/2 rounded-full bg-zinc-900" />
          <div className="relative aspect-[9/20] overflow-hidden rounded-[1.9rem]"><Image src={screens[selected]} alt={`Tela ${selected + 1} do aplicativo Conduo ampliada`} fill className="object-cover" sizes="360px" priority /></div>
          <div className="absolute inset-x-0 -bottom-14 flex items-center justify-center gap-4">
            <Button size="icon" variant="secondary" onClick={() => move(-1)} aria-label="Tela anterior"><ChevronLeft className="h-5 w-5" /></Button>
            <span className="min-w-16 text-center text-sm text-white">{selected + 1} / {screens.length}</span>
            <Button size="icon" variant="secondary" onClick={() => move(1)} aria-label="Próxima tela"><ChevronRight className="h-5 w-5" /></Button>
          </div>
        </div>}
      </DialogContent>
    </Dialog>
  </div>
}
