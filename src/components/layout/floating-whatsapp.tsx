import { MessageCircle } from "lucide-react"
import { contactWhatsappUrl } from "@/lib/business"

// Componente de servidor: não envia JavaScript ao navegador.
export function FloatingWhatsApp() {
  return (
    <a
      href={contactWhatsappUrl}
      aria-label="Fale Conosco pelo WhatsApp da Vero Gusto"
      target="_blank"
      data-gtm="click_contact"
      data-placement="floating"
      rel="noopener noreferrer"
      className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-50 flex items-center gap-2 bg-brand-green text-white px-4 md:px-5 py-3 min-h-12 rounded-full shadow-[2px_2px_0px_0px_rgba(20,23,26,1)] md:shadow-[4px_4px_0px_0px_rgba(20,23,26,1)] hover:-translate-y-1 hover:shadow-[4px_4px_0px_0px_rgba(20,23,26,1)] md:hover:shadow-[6px_6px_0px_0px_rgba(20,23,26,1)] transition-[transform,box-shadow] duration-300 border-2 border-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
    >
      <MessageCircle className="w-6 h-6 fill-current" aria-hidden="true" />
      <span className="font-bold text-sm md:text-base uppercase tracking-wider hidden sm:inline-block">
        Fale Conosco
      </span>
    </a>
  )
}
