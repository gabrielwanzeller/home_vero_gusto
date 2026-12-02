import Link from "next/link"
import { ArrowRight, ChevronRight } from "lucide-react"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { JsonLd } from "@/components/seo-page"
import { breadcrumbJsonLd } from "@/lib/seo"
import { cn } from "@/lib/utils"

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main id="conteudo" className="flex-1">{children}</main>
      <Footer />
    </div>
  )
}

export function SectionHeader({ eyebrow, title, description, align = "left", as: Tag = "h2", className }: {
  eyebrow?: string
  title: React.ReactNode
  description?: React.ReactNode
  align?: "left" | "center"
  as?: "h1" | "h2"
  className?: string
}) {
  return (
    <div className={cn("max-w-2xl space-y-4", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <Tag className="text-[2.1rem] leading-[1.08] font-medium text-foreground md:text-5xl">{title}</Tag>
      {description && <p className="text-lg leading-relaxed text-muted-foreground">{description}</p>}
    </div>
  )
}

/** Botão principal: leva ao formulário de orçamento (rastreado como generate_form). */
export function QuoteCta({ children = "Consultar disponibilidade", className, variant = "primary" }: { children?: React.ReactNode; className?: string; variant?: "primary" | "light" }) {
  return (
    <Link
      href="/orcamento#solicitar"
      data-gtm="generate_form"
      className={cn(
        "group inline-flex min-h-14 items-center justify-center gap-2 rounded-full px-7 text-base font-semibold shadow-soft transition-[background-color,box-shadow] md:text-lg",
        variant === "primary" ? "bg-primary text-primary-foreground hover:bg-primary-hover hover:shadow-lift" : "bg-background text-primary hover:bg-white",
        className,
      )}
    >
      {children}
      <ArrowRight className="size-5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
    </Link>
  )
}

export function TextLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <Link href={href} className={cn("group inline-flex items-center gap-1.5 font-semibold text-primary underline-offset-4 hover:underline", className)}>
      {children}
      <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
    </Link>
  )
}

export function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(items)} />
      <nav aria-label="Você está em" className="text-sm text-muted-foreground">
        <ol className="flex flex-wrap items-center gap-1.5">
          {items.map((item, index) => (
            <li key={item.path} className="flex items-center gap-1.5">
              {index > 0 && <ChevronRight className="size-3.5" aria-hidden="true" />}
              {index === items.length - 1
                ? <span aria-current="page" className="text-foreground">{item.name}</span>
                : <Link href={item.path} className="hover:text-primary">{item.name}</Link>}
            </li>
          ))}
        </ol>
      </nav>
    </>
  )
}
