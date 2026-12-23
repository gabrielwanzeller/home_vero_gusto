'use client'

import Image from 'next/image'
import { useState } from 'react'
import { Play } from 'lucide-react'

/**
 * Mostra apenas a capa do vídeo; o player (iframe) só é carregado quando o
 * visitante clica. Assim a página não baixa players de terceiros ao abrir.
 */
export function VideoPreview({ src, poster, title, priority = false, showTitle = true }: { src: string; poster: string; title: string; priority?: boolean; showTitle?: boolean }) {
  const [loaded, setLoaded] = useState(false)
  const autoplaySrc = src.replace('autoplay=false', 'autoplay=true')
  return loaded ? (
    <iframe src={autoplaySrc} title={title} className="absolute inset-0 h-full w-full border-0" allow="autoplay;encrypted-media;picture-in-picture;fullscreen" allowFullScreen />
  ) : (
    <>
      <button type="button" onClick={() => setLoaded(true)} className="absolute inset-0 h-full w-full cursor-pointer focus-visible:outline-4 focus-visible:outline-offset-[-6px] focus-visible:outline-primary">
        <Image src={poster} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px" className="object-cover" priority={priority} />
        <span className="absolute inset-0 bg-black/20" aria-hidden="true" />
        <span className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
          <span className="rounded-full bg-primary p-5 text-white border-2 border-white shadow-hard"><Play className="h-8 w-8" fill="currentColor" /></span>
        </span>
        <span className="absolute bottom-4 inset-x-4 rounded-lg bg-black/80 px-3 py-2 text-sm font-bold text-white text-left">
          {showTitle ? title : <span className="sr-only">{title}</span>}
          <span className="block font-normal">Clique para assistir ao vídeo</span>
        </span>
      </button>
      <noscript><a href={src} className="absolute inset-x-4 bottom-4 z-10 rounded-lg bg-white text-primary p-4 font-bold underline">Assistir ao vídeo: {title}</a></noscript>
    </>
  )
}
