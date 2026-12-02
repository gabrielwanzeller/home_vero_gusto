import Link from "next/link"
import Image from "next/image"
import { Instagram } from "lucide-react"
import { business, whatsappUrl } from "@/lib/business"
import { regions } from "@/lib/regions"

export function Footer() {
  return (
    <footer className="bg-ink text-white/80">
      <div className="container-page grid gap-12 py-16 md:grid-cols-12 md:py-20">
        <div className="space-y-5 md:col-span-4">
          <Link href="/" className="relative block h-12 w-40" aria-label={`${business.name} — página inicial`}>
            <Image src="/images/logo-vero-gusto/logo-white.png" alt="" fill sizes="160px" className="object-contain object-left" />
          </Link>
          <p className="max-w-xs text-[0.95rem] leading-relaxed text-white/65">
            Rodízio de pizza em domicílio para eventos em Brasília, no Distrito Federal e Entorno. Forno, equipe e pizzas assadas no local.
          </p>
          <p className="text-sm text-white/45">CNPJ {business.cnpj}</p>
        </div>

        <nav aria-label="Páginas" className="md:col-span-2">
          <h2 className="mb-4 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-white/45">Site</h2>
          <ul className="space-y-2.5 text-[0.95rem]">
            <li><Link className="hover:text-white" href="/cardapio">Cardápio</Link></li>
            <li><Link className="hover:text-white" href="/orcamento">Orçamento</Link></li>
            <li><Link className="hover:text-white" href="/eventos">Eventos realizados</Link></li>
            <li><Link className="hover:text-white" href="/tipos-de-evento">Tipos de evento</Link></li>
            <li><Link className="hover:text-white" href="/#perguntas">Perguntas frequentes</Link></li>
            <li><Link className="hover:text-white" href="/avalie">Avalie sua experiência</Link></li>
          </ul>
        </nav>

        <nav aria-label="Regiões atendidas" className="md:col-span-3">
          <h2 className="mb-4 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-white/45">Regiões</h2>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-[0.95rem] md:grid-cols-1">
            {regions.map(region => (
              <li key={region.slug}><Link className="hover:text-white" href={`/regioes/${region.slug}`}>Pizza {region.preposition} {region.name}</Link></li>
            ))}
          </ul>
        </nav>

        <div className="space-y-4 md:col-span-3">
          <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-white/45">Contato</h2>
          <a href={whatsappUrl("Olá! Vim pelo site da Vero Gusto.")} target="_blank" rel="noopener noreferrer" data-gtm="click_contact" data-placement="footer" className="block font-serif text-2xl text-white hover:text-crust">
            {business.phone}
          </a>
          <p className="text-sm text-white/55">Atendimento pelo WhatsApp. {business.productionBaseText}</p>
          <a href={business.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-white">
            <Instagram className="size-5" aria-hidden="true" /> @verogusto.eventos
          </a>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="container-page py-6 text-sm text-white/40">© {new Date().getFullYear()} Vero Gusto. Todos os direitos reservados.</p>
      </div>
    </footer>
  )
}
