import { Plus } from "lucide-react"
import { JsonLd } from "@/components/seo-page"
import { SectionHeader } from "@/components/site/primitives"
import { faqJsonLd } from "@/lib/seo"

export function FaqSection({ items, title = "Perguntas frequentes", eyebrow = "Dúvidas", withSchema = true }: {
  items: readonly { question: string; answer: string }[]
  title?: string
  eyebrow?: string
  withSchema?: boolean
}) {
  return (
    <section id="perguntas" className="section">
      {withSchema && <JsonLd data={faqJsonLd(items)} />}
      <div className="container-page grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <SectionHeader eyebrow={eyebrow} title={title} description="Não encontrou sua dúvida? Chame a equipe no WhatsApp." />
        <div className="divide-y divide-border border-y border-border">
          {items.map(item => (
            <details key={item.question} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-medium hover:text-primary">
                {item.question}
                <Plus className="size-5 shrink-0 text-primary transition-transform group-open:rotate-45" aria-hidden="true" />
              </summary>
              <p className="pb-6 pr-10 leading-relaxed text-muted-foreground">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
