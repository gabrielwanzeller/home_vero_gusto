import { Instagram, MessageCircle } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { business, contactWhatsappUrl } from "@/lib/business"

const footerLinks = [
  { href: "/", label: "Início" },
  { href: "/cardapio", label: "Cardápio" },
  { href: "/orcamento", label: "Orçamento" },
  { href: "/tipos-de-evento", label: "Tipos de evento" },
  { href: "/rodizio-de-pizza-em-casa", label: "Rodízio em casa" },
  { href: "/pizza-para-aniversario", label: "Aniversários" },
  { href: "/buffet-de-pizza", label: "Buffet de pizza" },
  { href: "/pizza-para-festa-infantil", label: "Festa infantil" },
  { href: "/pizza-para-festa-de-15-anos", label: "15 anos" },
  { href: "/pizza-para-casamento", label: "Casamentos" },
  { href: "/pizza-para-eventos-corporativos", label: "Eventos corporativos" },
  { href: "/avalie", label: "Avalie sua experiência" },
  { href: "/politica-de-privacidade", label: "Política de privacidade" },
]

export function Footer() {
  return (
    <footer className="bg-zinc-950 text-white border-t-4 border-foreground pt-12 pb-24 md:pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 mb-12">
          {/* Marca */}
          <div className="space-y-4 text-center md:text-left flex flex-col items-center md:items-start">
            <Link href="/" prefetch={false} aria-label="Vero Gusto — página inicial" className="inline-block transition-opacity hover:opacity-90">
              <Image
                src="/images/logo-vero-gusto/logo-white.png"
                alt=""
                width={160}
                height={40}
                className="h-12 md:h-16 w-auto object-contain"
              />
            </Link>
            <p className="text-zinc-300 text-sm max-w-xs mx-auto md:mx-0">
              Rodízio de pizza artesanal para eventos em Brasília, em todo o Distrito Federal e Entorno.
            </p>
            <p className="text-zinc-300 text-sm max-w-xs mx-auto md:mx-0">
              CNPJ: {business.cnpj}
            </p>
          </div>

          {/* Contato */}
          <div className="space-y-4 text-center">
            <h2 className="font-display font-bold text-lg uppercase tracking-wider text-zinc-300">
              Contato
            </h2>
            <div className="space-y-2">
              <p className="font-bold text-lg">
                <a href={contactWhatsappUrl} target="_blank" rel="noopener noreferrer" data-placement="footer" className="inline-flex items-center gap-2 hover:text-primary transition-colors min-h-12">
                  <MessageCircle className="w-5 h-5" aria-hidden="true" />
                  +55 {business.phone}
                </a>
              </p>
              <p className="text-zinc-300">Atendimento pelo WhatsApp</p>
              <p className="text-zinc-300 text-sm">{business.productionBaseText}</p>
            </div>
          </div>

          {/* Redes sociais */}
          <div className="space-y-4 text-center md:text-right flex flex-col items-center md:items-end">
            <h2 className="font-display font-bold text-lg uppercase tracking-wider text-zinc-300">
              Redes Sociais
            </h2>
            <a
              href={business.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-zinc-300 hover:text-white transition-colors group min-h-12"
            >
              <Instagram className="w-5 h-5 group-hover:scale-110 transition-transform" aria-hidden="true" />
              <span>@verogusto.eventos</span>
            </a>
            <a
              href={business.googleProfile}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-300 hover:text-white transition-colors underline underline-offset-4"
            >
              Perfil da Vero Gusto no Google
            </a>
          </div>
        </div>

        <nav aria-label="Links do rodapé" className="flex flex-wrap justify-center gap-x-6 gap-y-1 mb-8 text-sm font-bold">
          {footerLinks.map(link => (
            <Link key={link.href} href={link.href} prefetch={false} className="py-2 hover:text-primary transition-colors">{link.label}</Link>
          ))}
        </nav>
        <div className="border-t border-zinc-800 pt-8 text-center">
          <p className="text-sm text-zinc-300">
            © {new Date().getFullYear()} Vero Gusto. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
