import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Check, MapPin } from "lucide-react"
import { Breadcrumbs, PageShell, QuoteCta, SectionHeader, TextLink } from "@/components/site/primitives"
import { EventCard } from "@/components/site/event-card"
import { FinalCta } from "@/components/site/final-cta"
import { JsonLd, SeoPage } from "@/components/seo-page"
import { VideoPreview } from "@/components/ui/video-preview"
import { business } from "@/lib/business"
import { getEvent, pastEvents } from "@/lib/events"
import { getRegion, regionLabel } from "@/lib/regions"
import { pageMetadata } from "@/lib/seo"

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return pastEvents.map(event => ({ slug: event.slug }))
}

export async function generateMetadata({ params }: Props) {
  const event = getEvent((await params).slug)
  if (!event) return {}
  return pageMetadata(`/eventos/${event.slug}`, event.title, `${event.summary} ${event.type} atendido pela Vero Gusto em ${event.regionName}, Brasília - DF.`, {
    image: { url: event.cover.src, alt: event.cover.alt },
  })
}

export default async function EventPage({ params }: Props) {
  const event = getEvent((await params).slug)
  if (!event) notFound()
  const path = `/eventos/${event.slug}`
  const region = event.regionSlug ? getRegion(event.regionSlug) : undefined
  const others = pastEvents.filter(item => item.slug !== event.slug).slice(0, 3)

  return (
    <PageShell>
      <SeoPage path={path} name={event.title} description={event.summary} />
      <JsonLd data={{
        '@context': 'https://schema.org', '@type': 'Article',
        headline: event.title, description: event.summary, inLanguage: 'pt-BR',
        image: [`${business.url}${event.cover.src}`],
        author: { '@id': `${business.url}/#organization` },
        publisher: { '@id': `${business.url}/#organization` },
        mainEntityOfPage: `${business.url}${path}`,
        contentLocation: { '@type': 'Place', name: `${event.place}, ${event.regionName}, Brasília - DF` },
        ...(event.date ? { datePublished: event.date } : {}),
      }} />

      <article>
        <header className="container-page grid items-center gap-10 pb-6 pt-8 md:pt-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div className="space-y-7">
            <Breadcrumbs items={[{ name: 'Início', path: '/' }, { name: 'Eventos realizados', path: '/eventos' }, { name: event.label, path }]} />
            <p className="eyebrow flex items-center gap-2"><MapPin className="size-4" aria-hidden="true" />{event.type} · {event.regionName}</p>
            <h1 className="text-[2.4rem] font-medium leading-[1.05] md:text-[3.5rem]">{event.title}</h1>
            <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">{event.summary}</p>
          </div>
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[2rem] shadow-lift lg:max-w-none">
            <Image src={event.cover.src} alt={event.cover.alt} fill priority sizes="(max-width: 1024px) 90vw, 480px" className="object-cover" style={{ objectPosition: event.coverPosition }} />
          </div>
        </header>

        <div className="container-page grid gap-12 py-16 md:py-20 lg:grid-cols-[1.3fr_0.7fr] lg:gap-20">
          <div className="space-y-6 text-lg leading-relaxed text-foreground/85">
            {event.body.map(paragraph => <p key={paragraph.slice(0, 32)}>{paragraph}</p>)}
            {region && (
              <p className="text-base text-muted-foreground">
                Mora na região? Veja como funciona o <Link href={`/regioes/${region.slug}`} className="font-semibold text-primary underline underline-offset-4">rodízio de pizza {regionLabel(region)}</Link>.
              </p>
            )}
          </div>
          <aside className="space-y-6">
            <div className="rounded-[1.5rem] border border-border bg-card p-7 shadow-soft">
              <h2 className="mb-5 text-2xl font-medium">Destaques</h2>
              <ul className="space-y-3">
                {event.highlights.map(item => <li key={item} className="flex gap-3"><Check className="mt-0.5 size-5 shrink-0 text-brand-green" aria-hidden="true" />{item}</li>)}
              </ul>
              <dl className="mt-6 space-y-2 border-t border-border pt-5 text-sm">
                <div className="flex justify-between gap-4"><dt className="text-muted-foreground">Local</dt><dd className="text-right">{event.place}</dd></div>
                <div className="flex justify-between gap-4"><dt className="text-muted-foreground">Formato</dt><dd className="text-right">{event.type}</dd></div>
              </dl>
            </div>
            <QuoteCta className="w-full">Quero um evento assim</QuoteCta>
          </aside>
        </div>

        {(event.video || event.gallery.length > 0) && (
          <section className="container-page pb-20" aria-label="Fotos e vídeo do evento">
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {event.video && (
                <div className="relative aspect-[9/16] overflow-hidden rounded-[1.5rem] bg-ink sm:row-span-2">
                  <VideoPreview src={event.video.iframeUrl} poster={event.video.poster} title={`Vídeo: ${event.label}`} sizes="(max-width: 640px) 90vw, 400px" />
                </div>
              )}
              {event.gallery.map(photo => (
                <div key={photo.src} className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem]">
                  <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 640px) 90vw, 400px" className="object-cover" />
                </div>
              ))}
            </div>
          </section>
        )}
      </article>

      <section className="section bg-secondary/60">
        <div className="container-page space-y-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader eyebrow="Mais eventos" title="Outras festas que atendemos" />
            <TextLink href="/eventos" className="shrink-0">Ver todos</TextLink>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {others.map(item => <EventCard key={item.slug} event={item} />)}
          </div>
        </div>
      </section>

      <FinalCta />
    </PageShell>
  )
}
