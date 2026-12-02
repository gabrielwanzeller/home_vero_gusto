import { SectionHeader, TextLink } from "@/components/site/primitives"
import { EventCard } from "@/components/site/event-card"
import { pastEvents } from "@/lib/events"

export function EventsPreview() {
  return (
    <section id="eventos" className="section bg-secondary/60">
      <div className="container-page space-y-12">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            eyebrow="Eventos realizados"
            title="Festas que já passaram pelo nosso forno"
            description="Aniversários, encontros e eventos em condomínio por todo o Distrito Federal."
          />
          <TextLink href="/eventos" className="shrink-0">Ver todos os eventos</TextLink>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pastEvents.map(event => <EventCard key={event.slug} event={event} />)}
        </div>
      </div>
    </section>
  )
}
