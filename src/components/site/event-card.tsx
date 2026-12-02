import Image from "next/image"
import Link from "next/link"
import { MapPin } from "lucide-react"
import type { PastEvent } from "@/lib/events"

export function EventCard({ event, headingLevel = "h3" }: { event: PastEvent; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel
  return (
    <article className="group relative overflow-hidden rounded-[1.5rem] bg-card shadow-soft transition-shadow hover:shadow-lift">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image src={event.cover.src} alt={event.cover.alt} fill sizes="(max-width: 768px) 90vw, 380px" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" style={{ objectPosition: event.coverPosition }} />
        <span className="absolute left-4 top-4 rounded-full bg-background/90 px-3 py-1 text-xs font-semibold uppercase tracking-wider">{event.type}</span>
      </div>
      <div className="space-y-2 p-6">
        <p className="flex items-center gap-1.5 text-sm text-muted-foreground"><MapPin className="size-4" aria-hidden="true" />{event.regionName}</p>
        <Heading className="text-xl font-medium leading-snug">
          <Link href={`/eventos/${event.slug}`} className="after:absolute after:inset-0">{event.label}</Link>
        </Heading>
        <p className="text-[0.95rem] leading-relaxed text-muted-foreground">{event.summary}</p>
      </div>
    </article>
  )
}
