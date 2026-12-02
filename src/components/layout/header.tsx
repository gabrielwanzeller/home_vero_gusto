"use client"

import Link from "next/link"
import Image from "next/image"
import { Menu, X } from "lucide-react"
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon"
import { business, whatsappUrl } from "@/lib/business"

const contactUrl = whatsappUrl("Olá! Vim pelo site da Vero Gusto e quero consultar disponibilidade para meu evento.")

export const navLinks = [
  { name: "Cardápio", href: "/cardapio" },
  { name: "Como funciona", href: "/#como-funciona" },
  { name: "Eventos realizados", href: "/eventos" },
  { name: "Regiões", href: "/regioes" },
  { name: "Orçamento", href: "/orcamento" },
]

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/90 backdrop-blur-md supports-[backdrop-filter]:bg-background/75">
      <div className="container-page flex h-[4.5rem] items-center justify-between gap-6">
        <Link href="/" className="relative block h-10 w-32 shrink-0 md:h-11 md:w-36" aria-label={`${business.name} — página inicial`}>
          <Image src="/images/logo-vero-gusto/logo-red.png" alt="" fill sizes="144px" className="object-contain object-left" priority />
        </Link>

        <nav aria-label="Navegação principal" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {navLinks.map(link => (
              <li key={link.href}>
                <Link href={link.href} className="text-[0.95rem] font-medium text-foreground/80 transition-colors hover:text-primary">{link.name}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={contactUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-gtm="click_contact"
            data-placement="header"
            className="hidden sm:inline-flex h-11 items-center gap-2 rounded-full bg-primary px-5 text-[0.95rem] font-semibold text-primary-foreground shadow-soft transition-colors hover:bg-primary-hover"
          >
            <WhatsAppIcon className="size-4" />
            Consultar data
          </a>

          <details className="group relative lg:hidden">
            <summary className="flex size-11 cursor-pointer list-none items-center justify-center rounded-full border border-border bg-card text-foreground" aria-label="Abrir menu">
              <Menu className="size-5 group-open:hidden" aria-hidden="true" />
              <X className="hidden size-5 group-open:block" aria-hidden="true" />
            </summary>
            <nav aria-label="Navegação móvel" className="absolute right-0 top-14 w-72 max-w-[calc(100vw-2.5rem)] rounded-2xl border border-border bg-card p-3 shadow-lift">
              {navLinks.map(link => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block rounded-xl px-4 py-3 font-medium hover:bg-secondary"
                  onClick={event => event.currentTarget.closest("details")?.removeAttribute("open")}
                >
                  {link.name}
                </Link>
              ))}
              <a href={contactUrl} target="_blank" rel="noopener noreferrer" data-gtm="click_contact" data-placement="menu" className="mt-2 flex items-center justify-center gap-2 rounded-full bg-primary px-4 py-3 font-semibold text-primary-foreground">
                <WhatsAppIcon className="size-4" /> Consultar data no WhatsApp
              </a>
            </nav>
          </details>
        </div>
      </div>
    </header>
  )
}
