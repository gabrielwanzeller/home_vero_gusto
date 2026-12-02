'use client'

import Image from 'next/image'
import { useState } from 'react'
import { Play } from 'lucide-react'

export function VideoPreview({ src, poster, title, priority = false, showTitle = true, sizes = '(max-width: 640px) 80vw, 300px' }: {
  src: string
  poster: string
  title: string
  priority?: boolean
  showTitle?: boolean
  sizes?: string
}) {
  const [loaded, setLoaded] = useState(false)
  return loaded ? (
    <iframe src={src.replace('autoplay=false', 'autoplay=true')} title={title} className="absolute inset-0 h-full w-full border-0" allow="autoplay;encrypted-media;picture-in-picture;fullscreen" allowFullScreen />
  ) : (
    <>
      <button type="button" onClick={() => setLoaded(true)} className="group absolute inset-0 h-full w-full cursor-pointer" aria-label={`Assistir ao vídeo: ${title}`}>
        <Image src={poster} alt="" fill sizes={sizes} className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" priority={priority} />
        <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
        <span className="absolute left-1/2 top-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-primary shadow-lift transition-transform group-hover:scale-105">
          <Play className="ml-1 size-7" fill="currentColor" aria-hidden="true" />
        </span>
        {showTitle && <span className="absolute inset-x-4 bottom-4 text-left font-serif text-xl text-white">{title}</span>}
      </button>
      <noscript><a href={src} className="absolute inset-x-4 bottom-4 z-10 rounded-lg bg-white p-3 font-semibold text-primary underline">Assistir ao vídeo: {title}</a></noscript>
    </>
  )
}
