import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { SectionHeader } from "@/components/site/primitives"
import { business } from "@/lib/business"
import { otherAreas, regionGroups, regions } from "@/lib/regions"

export function RegionsSection({ headingLevel = "h2", showHeader = true }: { headingLevel?: "h1" | "h2"; showHeader?: boolean }) {
  return (
    <section id="regiao" className={showHeader ? "section" : "pb-20"}>
      <div className="container-page space-y-12">
        {showHeader && (
          <SectionHeader
            as={headingLevel}
            eyebrow="Onde atendemos"
            title="Rodízio de pizza em todo o Distrito Federal e Entorno"
            description={`${business.coverageText} Veja como funciona o atendimento na sua região.`}
          />
        )}
        <div className="grid gap-6 md:grid-cols-3">
          {regionGroups.map(group => (
            <div key={group} className="rounded-[1.5rem] border border-border bg-card p-6 shadow-soft">
              <h3 className="mb-4 text-xl font-medium">{group}</h3>
              <ul className="space-y-1">
                {regions.filter(region => region.group === group).map(region => (
                  <li key={region.slug}>
                    <Link href={`/regioes/${region.slug}`} className="group flex items-center justify-between rounded-xl px-3 py-2.5 hover:bg-secondary">
                      <span>Pizza {region.preposition} <strong className="font-semibold">{region.name}</strong></span>
                      <ArrowUpRight className="size-4 text-primary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="rounded-[1.5rem] bg-secondary px-6 py-5">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Também atendemos</p>
          <p className="leading-relaxed text-foreground/80">{otherAreas.join(" · ")} e demais regiões do DF e Entorno.</p>
        </div>
      </div>
    </section>
  )
}
