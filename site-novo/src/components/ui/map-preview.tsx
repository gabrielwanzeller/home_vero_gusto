'use client'

import { useState } from 'react'
import { MapPin } from 'lucide-react'

const MAP_SRC = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d491462.2314588756!2d-48.12676839836883!3d-15.774996780720564!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd612474a795f353%3A0x365d3e8e1af77c72!2sVero%20Gusto%20Pizzaria%20-%20Rod%C3%ADzio%20em%20Casa%20Bras%C3%ADlia!5e0!3m2!1spt-BR!2sbr!4v1775945693656!5m2!1spt-BR!2sbr'

/** O mapa do Google só é carregado quando o visitante pede. */
export function MapPreview() {
  const [loaded, setLoaded] = useState(false)
  if (loaded) {
    return (
      <iframe
        title="Mapa de referência da base de produção da Vero Gusto"
        src={MAP_SRC}
        className="absolute inset-0 w-full h-full"
        style={{ border: 0 }}
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
      />
    )
  }
  return (
    <button
      type="button"
      onClick={() => setLoaded(true)}
      className="absolute inset-0 w-full h-full cursor-pointer bg-secondary focus-visible:outline-4 focus-visible:outline-offset-[-6px] focus-visible:outline-primary"
      style={{
        backgroundImage:
          'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)',
        backgroundSize: '32px 32px',
      }}
    >
      <span className="relative z-10 flex flex-col items-center gap-3">
        <MapPin className="w-16 h-16 text-primary fill-current drop-shadow-md" aria-hidden="true" />
        <span className="bg-white border-2 border-foreground rounded-lg px-4 py-2 font-bold uppercase text-sm shadow-[3px_3px_0px_0px_rgba(20,23,26,1)]">
          Ver mapa da região
        </span>
      </span>
    </button>
  )
}
