'use client'

import Image from 'next/image'
import { useState } from 'react'
import { Play } from 'lucide-react'

/**
 * Capa otimizada (AVIF/WebP) do vídeo principal. O arquivo de vídeo só é
 * baixado quando o visitante pede para assistir.
 */
export function HeroVideo() {
  const [playing, setPlaying] = useState(false)
  return (
    <div className="relative w-full max-w-md mx-auto aspect-[4/5] bg-black rounded-2xl shadow-hard overflow-hidden border-2 border-black rotate-1 hover:rotate-0 transition-transform duration-300">
      {playing ? (
        <video controls autoPlay playsInline preload="auto" poster="/videos/hero/poster.jpg" className="absolute inset-0 h-full w-full object-cover" aria-label="Vero Gusto preparando pizzas em um evento">
          <source src="/videos/hero/video-hero-720.mp4" type="video/mp4" />
          <source src="/videos/hero/video-hero.mp4" type="video/mp4" />
        </video>
      ) : (
        <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0 h-full w-full cursor-pointer focus-visible:outline-4 focus-visible:outline-offset-[-6px] focus-visible:outline-white">
          <Image src="/videos/hero/poster.jpg" alt="" fill sizes="(max-width: 480px) 92vw, 448px" className="object-cover" />
          <span className="absolute inset-0 bg-black/10" aria-hidden="true" />
          <span className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
            <span className="rounded-full bg-primary p-5 text-white border-2 border-white shadow-hard group-hover:scale-110 transition-transform"><Play className="h-9 w-9" fill="currentColor" /></span>
          </span>
          <span className="absolute bottom-6 -right-0 bg-white border-2 border-black px-4 py-2 rounded-lg shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] rotate-2">
            <span className="font-bold text-sm uppercase flex items-center gap-2 text-primary">
              <span className="w-2 h-2 bg-primary rounded-full" aria-hidden="true" />
              Veja como funciona
            </span>
          </span>
          <span className="sr-only">: assistir ao vídeo da Vero Gusto preparando pizzas em um evento</span>
        </button>
      )}
    </div>
  )
}
