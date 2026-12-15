"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Menu, MessageCircle } from "lucide-react"
import { contactWhatsappUrl } from "@/lib/business"

const navLinks = [
  { name: "Por que nós", href: "/#porque-nos" },
  { name: "Como funciona", href: "/#como-funciona" },
  { name: "Depoimentos", href: "/#depoimentos" },
  { name: "Cardápio", href: "/cardapio" },
  { name: "Eventos", href: "/tipos-de-evento" },
  { name: "Orçamento", href: "/orcamento" },
]

export function Header({ solid = false }: { solid?: boolean }) {
  const [isScrolled, setIsScrolled] = React.useState(false)
  // O logo vermelho só é necessário depois da rolagem; ele é carregado quando
  // a página termina de abrir, sem disputar banda com o conteúdo principal.
  const [loadAltLogo, setLoadAltLogo] = React.useState(solid)

  React.useEffect(() => {
    if (solid) return
    const enable = () => setLoadAltLogo(true)
    if (document.readyState === "complete") {
      const id = window.setTimeout(enable, 300)
      return () => window.clearTimeout(id)
    }
    window.addEventListener("load", enable, { once: true })
    return () => window.removeEventListener("load", enable)
  }, [solid])

  React.useEffect(() => {
    if (solid) return
    let rafId = 0
    const handleScroll = () => {
      cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(() => setIsScrolled(window.scrollY > 10))
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    handleScroll()
    return () => {
      window.removeEventListener("scroll", handleScroll)
      cancelAnimationFrame(rafId)
    }
  }, [solid])

  const filled = isScrolled || solid

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,backdrop-filter,padding,box-shadow] duration-300 ${
        filled ? "bg-white/95 shadow-sm py-3" : "bg-transparent py-5 md:py-6"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <Link
          href="/"
          aria-label="Vero Gusto — página inicial"
          className="relative inline-block h-12 md:h-16 w-36 md:w-48 transition-opacity hover:opacity-90"
        >
          {(loadAltLogo || filled) && <Image
            src="/images/logo-vero-gusto/logo-red.png"
            alt=""
            fill
            sizes="(max-width: 768px) 144px, 192px"
            className={`object-contain object-left transition-opacity duration-300 ${filled ? "opacity-100" : "opacity-0"}`}
            priority={solid}
          />}
          {!solid && (
            <Image
              src="/images/logo-vero-gusto/logo-white.png"
              alt=""
              fill
              sizes="(max-width: 768px) 144px, 192px"
              className={`object-contain object-left transition-opacity duration-300 ${filled ? "opacity-0" : "opacity-100"}`}
              priority
            />
          )}
        </Link>

        <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-5">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              prefetch={false}
              className={`text-sm font-bold uppercase tracking-wide transition-colors ${
                filled ? "text-foreground hover:text-primary" : "text-white hover:text-white/80"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <Button
            className={`rounded-full font-bold shadow-hard hover:translate-y-1 hover:shadow-none transition-[transform,box-shadow] hidden lg:flex ${
              filled ? "bg-primary text-primary-foreground" : "bg-white text-primary border-0"
            }`}
            data-gtm="click_contact"
            data-placement="header"
            size="lg"
            asChild
          >
            <a href={contactWhatsappUrl} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="w-4 h-4 mr-2" aria-hidden="true" />
              Falar no WhatsApp
            </a>
          </Button>

          <details className="lg:hidden relative">
            <summary className="list-none cursor-pointer rounded-full bg-white text-foreground p-3 border-2 border-foreground focus-visible:outline-2 focus-visible:outline-primary [&::-webkit-details-marker]:hidden" aria-label="Abrir navegação">
              <Menu className="w-6 h-6" aria-hidden="true" />
            </summary>
            <nav aria-label="Navegação móvel" className="absolute right-0 top-16 w-64 max-w-[85vw] bg-white text-foreground border-2 border-foreground rounded-xl p-4 shadow-hard">
              {navLinks.map(link => (
                <Link key={link.href} href={link.href} prefetch={false} className="block py-3 px-2 font-bold hover:text-primary" onClick={event => event.currentTarget.closest('details')?.removeAttribute('open')}>
                  {link.name}
                </Link>
              ))}
              <a href={contactWhatsappUrl} target="_blank" rel="noopener noreferrer" data-placement="header_menu" className="block py-3 px-2 font-bold text-brand-green">Falar no WhatsApp</a>
            </nav>
          </details>
        </div>
      </div>
    </header>
  )
}
