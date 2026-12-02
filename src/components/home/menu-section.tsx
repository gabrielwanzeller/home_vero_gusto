import Image from "next/image"
import { QuoteCta, SectionHeader, TextLink } from "@/components/site/primitives"
import { business, menuCategories } from "@/lib/business"
import { photos } from "@/lib/media"

const categoryPhotos = [photos.pizzaiolo, photos.marguerita, photos.docesDetalhe]
const categoryPositions = ["50% 85%", "50% 50%", "50% 50%"]
const categoryNotes = ["Para abrir o apetite", "O coração do rodízio", "Para fechar a noite"]

export function MenuSection({ full = false }: { full?: boolean }) {
  const CategoryHeading = full ? "h2" : "h3"
  return (
    <section id="cardapio" className={full ? "pb-20 md:pb-28" : "section bg-secondary/60"}>
      <div className="container-page space-y-12">
        {!full && (
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader eyebrow="Cardápio" title="Entradas, pizzas salgadas e doces" description={business.menuText} />
            <TextLink href="/cardapio" className="shrink-0">Ver cardápio completo</TextLink>
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-3">
          {menuCategories.map((category, index) => (
            <article key={category.title} className="overflow-hidden rounded-[1.75rem] border border-border bg-card shadow-soft">
              <div className="relative aspect-[16/10]">
                <Image src={categoryPhotos[index].src} alt={categoryPhotos[index].alt} fill sizes="(max-width: 1024px) 90vw, 400px" className="object-cover" style={{ objectPosition: categoryPositions[index] }} />
              </div>
              <div className="p-7">
                <p className="eyebrow mb-2 text-[0.75rem]">{categoryNotes[index]}</p>
                <CategoryHeading className="mb-5 text-3xl font-medium">{category.title}</CategoryHeading>
                <ul className="divide-y divide-border/70">
                  {category.items.map(item => (
                    <li key={item} className="py-2.5 text-foreground/85">{item}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <div className="flex flex-col items-center gap-4 text-center">
          <p className="max-w-2xl text-muted-foreground">{business.doughText} Consulte a equipe sobre ingredientes e restrições alimentares dos convidados.</p>
          <QuoteCta>Consultar cardápio para meu evento</QuoteCta>
        </div>
      </div>
    </section>
  )
}
