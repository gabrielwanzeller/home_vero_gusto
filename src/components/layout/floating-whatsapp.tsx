import { WhatsAppIcon } from "@/components/ui/whatsapp-icon"
import { whatsappUrl } from "@/lib/business"

const url = whatsappUrl("Olá! Vim pelo site da Vero Gusto e quero consultar disponibilidade para meu evento.")

export function FloatingWhatsApp() {
  return (
    <a
      href={url}
      aria-label="Falar com a Vero Gusto no WhatsApp"
      target="_blank"
      rel="noopener noreferrer"
      data-gtm="click_contact"
      data-placement="floating"
      className="fixed bottom-4 right-4 z-50 flex items-center gap-2 rounded-full bg-brand-green px-4 py-3 text-white shadow-lift transition-transform duration-200 hover:-translate-y-0.5 md:bottom-6 md:right-6 md:px-5"
    >
      <WhatsAppIcon className="size-6" />
      <span className="hidden text-sm font-semibold sm:inline">WhatsApp</span>
    </a>
  )
}
