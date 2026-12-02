import { Breadcrumbs, PageShell, SectionHeader } from "@/components/site/primitives"
import { EventCard } from "@/components/site/event-card"
import { FinalCta } from "@/components/site/final-cta"
import { SeoPage } from "@/components/seo-page"
import { pastEvents } from "@/lib/events"
import { pageMetadata } from "@/lib/seo"

const description = 'Veja aniversários, encontros e eventos em condomínio atendidos pela Vero Gusto em Águas Claras, Park Way, Jardim Botânico e outras regiões do DF.'

export const metadata = pageMetadata('/eventos', 'Eventos realizados com rodízio de pizza em Brasília', description)

export default function EventosPage() {
  return (
    <PageShell>
      <SeoPage path="/eventos" name="Eventos realizados" description={description} />
      <div className="container-page space-y-8 pb-12 pt-8 md:pt-12">
        <Breadcrumbs items={[{ name: 'Início', path: '/' }, { name: 'Eventos realizados', path: '/eventos' }]} />
        <SectionHeader
          as="h1"
          eyebrow="Eventos realizados"
          title="Festas que já passaram pelo nosso forno"
          description="Cada evento tem um espaço e um formato diferente. Veja como montamos a operação em casas, jardins e salões de condomínio pelo Distrito Federal."
        />
      </div>
      <section className="pb-20 md:pb-28">
        <div className="container-page grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {pastEvents.map(event => <EventCard key={event.slug} event={event} headingLevel="h2" />)}
        </div>
      </section>
      <FinalCta title="O próximo evento pode ser o seu" />
    </PageShell>
  )
}
